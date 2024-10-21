import frappe
import requests
from frappe import _
from frappe.utils.file_manager import save_file,get_random_filename
import re
import uuid
import json
import time
import base64
from datetime import datetime, timedelta
import math
from frappe.exceptions import DoesNotExistError
from frappe.utils import format_datetime
from dateutil.relativedelta import relativedelta


@frappe.whitelist(allow_guest=True)
def playerSettings():
    # header_settings = frappe.get_doc('Header Settings')
    player_settings = frappe.get_doc('Player Settings')
    if player_settings:
        for key in vars(player_settings):
            value = getattr(player_settings, key)
            if isinstance(value, str) and (key.endswith('_text') or key.endswith('_title') or key.endswith('_description') or key.endswith('_yes') or key.endswith('_no')):
                new_value = _(value)
                setattr(player_settings, key, new_value)
        
        for tut_name in ['config_tutorial', 'info_tutorial', 'translation_tutorial']:
            tut_list = getattr(player_settings, tut_name)
            if isinstance(tut_list, list):
                for tut in tut_list:
                    if 'title' in vars(tut) and 'description' in vars(tut):
                        setattr(tut, 'title', _(getattr(tut, 'title')))
                        setattr(tut, 'description', _(getattr(tut, 'description')))
        

    accessibility_settings = frappe.get_doc('Accessibility Settings').as_dict()
    keys_to_exclude = {'owner', 'creation', 'modified', 'modified_by', 'parent', 'parentfield', 'parenttype', 'idx', 'docstatus', 'doctype'}
    accessibility_settings = {key: value for key, value in accessibility_settings.items() if key not in keys_to_exclude}
    all_data = {**player_settings.as_dict(), 'accessibility_settings': accessibility_settings}
    
    return all_data
    return player_settings


# Dashboard
# profile
@frappe.whitelist(allow_guest=True, methods=['GET'])
def getProfileAndSettings():
# def getProfile(username=None):
    # {'data': frappe.local.form_dict,'user':username}
    # if not username:
        # if frappe.session.user == "Guest":
            # return {'error': _("No username provided and no logged-in user found.")}
        # username = frappe.session.user
    
    if frappe.session.user == "Guest":
        return {'error': _("No username provided and no logged-in user found.")}
    username = frappe.session.user

    user_exists = frappe.db.exists('User', {'name': username})
    if not user_exists:
        return {'error': _("User not found.")}

    # Fetch user details
    user_details = frappe.db.get_value('User', {'name': username}, ["name","enabled","email","first_name","middle_name","last_name","full_name","username","language","currency","time_zone","user_image"], as_dict=True)

    if not user_details:
        return {'error': _("User details could not be fetched.")}

    # Fetch the Tamkin User doc associated with this user
    tamkin_user = frappe.db.exists('Tamkin User', {'user': username})
    if not tamkin_user:
        return {"error": "User not found"}
    tamkin_user = frappe.get_doc('Tamkin User', {'user': username})
    # Fetch the Tamkin User package associated with this user
    user_package = frappe.get_doc('Packages', tamkin_user.package) if tamkin_user.package else None

    # 'dictionaries' is the field in 'User Dictionary' that links to 'Dictionary'
    dictionary_names = [d.dictionary for d in tamkin_user.get('dictionaries')]
    service_names = [s.service for s in tamkin_user.get('service_purchases')]

    # Fetch the actual Dictionary documents based on extracted IDs
    # dictionaries = [frappe.get_doc('Dictionary', d_id).as_dict() for d_id in dictionary_names]
    dictionaries = frappe.get_all('Dictionary',  filters={'name': ['in', dictionary_names]}, fields=["name","title","code","lft","rgt","is_group","old_parent","parent_dictionary"])
    services = frappe.get_all('Service Purchase',  filters={'name': ['in', service_names]}, fields=["*"]) #title,cost
    
    tamkin_user_dict = tamkin_user.as_dict()
    payment_methods = tamkin_user_dict.get("payment_methods", [])
    # Initialize a list to hold only the formatted card numbers
    formatted_payment_methods = formatPaymentMethods(payment_methods)
    # dashboard settings
    dashboard_settings_dict = frappe.get_doc('Tamkin Dashboard Settings').as_dict()
    keys_to_exclude = {'owner', 'creation', 'modified', 'modified_by', 'parent', 'parentfield', 'parenttype', 'idx', 'docstatus', 'doctype'}
    dashboard_settings = {key: value for key, value in dashboard_settings_dict.items() if key not in keys_to_exclude}
    profile_info = {'dashboard_settings': dashboard_settings}
    # get the next higher package in 'sorting' after the user selected package
    current_package_sorting = (int(user_package.get('sorting')) or 0) if user_package else 0
    next_package = frappe.get_all('Packages',  filters={'sorting': ['>', current_package_sorting]}, fields=["name", "advertising_sentence", "image","title","sorting"], limit=1)
    if next_package:
        profile_info['next_package'] = next_package[0]
    # Merge user_details and tamkin_user_dict
    # If there are overlapping keys, tamkin_user_dict's values will override user_details's values
    profile_info['user'] = {**user_details, **tamkin_user_dict, 'service_purchases':services, 
                    'dictionaries':dictionaries, 'package':user_package,
                    'payment_methods':formatted_payment_methods,
    }


    # user_details.tamkin = tamkin_user
    # user_details.dictionaries = related_dictionaries
    return profile_info

@frappe.whitelist(allow_guest=False)
def getNotifications(unread_count_only = False):
    username = frappe.session.user
    tamkin_user = frappe.db.exists('Tamkin User', {'user': username})
    if not tamkin_user:
        return {"error": "User not found"}
    tamkin_user = frappe.get_doc('Tamkin User', {'user': username})

    or_filters = [["user", "=", tamkin_user.get("name")], ["user", "=", ""]]
    if unread_count_only:
        # get general ("") and user notifications
        unread_count = frappe.db.count("Dashboard Notification", {"user": ["in", [tamkin_user.get("name"), ""]], "status": ["!=", "Read"]})
        return {'unread_count': unread_count}
    notifications = frappe.get_all("Dashboard Notification", or_filters=or_filters, fields=["name", "user", "title", "message", "status", "type", "image", "details", "creation"])
    unread_count = sum(1 for notification in notifications if notification.get('status') != 'Read')
    return {'notifications': notifications, 'unread_count': unread_count}

@frappe.whitelist(allow_guest=False)
def readNotification(notification_name):
    notification = frappe.get_doc("Dashboard Notification", notification_name)
    # Check if notification belongs to the authenticated user or general notification (user="")
    if notification.user and notification.user != frappe.session.user:
        return _("You don't have permission to update this notification")

    # Update notification status
    notification.status = "Read"
    notification.save(ignore_permissions=True)
    frappe.db.commit()

    return _("Notification marked as read")

@frappe.whitelist(allow_guest=False)
def setActiveCharacter(character_name):
    character = frappe.get_doc("Character", character_name)
    username = frappe.session.user
    tamkin_user = frappe.db.exists('Tamkin User', {'user': username})
    if not tamkin_user:
        return {"error": "User not found"}
    tamkin_user = frappe.get_doc('Tamkin User', {'user': username})

    frappe.db.begin()
    purchased = False
    user_characters = frappe.get_all('User Character', filters={'user': tamkin_user.get("name")}, fields=["name","user","character","selected"])
    if user_characters:
        for user_character in user_characters:
            if user_character.get("character") == character.get("name"):
                purchased = True
                frappe.db.set_value('User Character', user_character.get("name"), 'selected', True)
                continue
            # unselect other characters
            if user_character.get("selected"):
                frappe.db.set_value('User Character', user_character.get("name"), 'selected', False)
    if purchased:
        frappe.db.commit()
    else:
        frappe.db.rollback()
        return {"error": _("You must buy this character first.")}
    return getSkinItemsAndCharacters()

@frappe.whitelist(allow_guest=False, methods=['POST'])
def persistClothes(clothes, character_name=None, persist_by='code', username=None):
    """
    this function accepts username as an arg because this is needed when calling this function from the register method
    because in it there is no session user
    """

    if persist_by not in ['code', 'name']:
        return {"error": "Invalid persist key value. Please use 'code' or 'name'."}
    username = username or frappe.session.user
    tamkin_user = frappe.db.exists('Tamkin User', {'user': username})
    if not tamkin_user:
        return {"error": "User not found"}
    tamkin_user = frappe.get_doc('Tamkin User', {'user': username})
    if not character_name:
        active_character = getActiveCharacter(tamkin_user)
        if not active_character:
            return {"error": _("You must select a character first.")}
        character_name = active_character.get("character")
    # check if user owns this character
    if not frappe.db.exists('User Character', {'user': tamkin_user.get("name"), 'character': character_name}):
        return {"error": "You don't own this character."}
    user_character = frappe.get_doc('User Character', {'user': tamkin_user.get("name"), 'character': character_name})
    # check if clothes is list (from createorder or register) or json (from client api)
    if not isinstance(clothes, list):
        clothes = json.loads(clothes)
        
    user_character.set("skin_settings", [])
    selected_skin_items = frappe.get_all('Skin Item', filters={persist_by: ['in', clothes]}, fields=['name', 'code', 'category'])
    for item in selected_skin_items:
        user_character.append('skin_settings', {'skin_item': item.get("name"),'category': item.get("category"), 'code': item.get("code"), 'settings': json.dumps({})})
    user_character.save(ignore_permissions=True)
    frappe.db.commit()
    return getSkinItemsAndCharacters()

def getActiveCharacter(tamkin_user = None):
    if not tamkin_user:
        username = frappe.session.user
        tamkin_user = frappe.db.exists('Tamkin User', {'user': username})
        if not tamkin_user:
            return None
        tamkin_user = frappe.get_doc('Tamkin User', {'user': username})
    # get selecte user character record
    active_character = frappe.db.exists('User Character', {'user': tamkin_user.get("name"), 'selected': True})
    if not active_character:
        return None
    active_character = frappe.get_doc('User Character', {'user': tamkin_user.get("name"), 'selected': True})
    return active_character
@frappe.whitelist(allow_guest=False)
def getDashboardSettings():
    return {'data': frappe.get_doc('Tamkin Dashboard Settings').as_dict()}

def is_password_strong(password):
    # Example criteria: length, contains number, contains uppercase, contains special character
    if len(password) < 8:
        return False
    if not any(char.isdigit() for char in password):
        return False
    if not any(char.isupper() for char in password):
        return False
    if not any(char in "!@#$%^&*()-_+=" for char in password):
        return False
    return True
@frappe.whitelist(allow_guest=True)
def register(full_name, email, password, confirm_password, phone=None):
    # Ensure that the email is not already registered
    if frappe.db.exists("User", email):
        return {'error': _('This email address is already registered')}
    # Ensure the new passwords match
    if password != confirm_password:
        return {'error': _("New password and confirmation do not match.")}
    if not is_password_strong(password):
        return {'error': _('Password strength is insufficient. Minimum 8 characters. Include symbols, numbers, and capital letters.')}
    # Validate phone number format
    if phone and not re.match(r'^\+?[1-9]?\d{9,15}$', phone):  
    # if not re.match(r'^(?:\+971)?5\d{7}$', phone): # UAE: optional +971 then 5 then 7 digits
        return {'error': _('Invalid phone number format')}

    try:
        # Create new user document
        user = frappe.get_doc({
            'doctype': 'User',
            'email': email,
            'owner': email,
            'first_name': full_name.split()[0],
            'last_name': ' '.join(full_name.split()[1:]) if len(full_name.split()) > 1 else '',
            'enabled': 1,
            'new_password': password,
            'send_welcome_email': 0,  # Set to 1 if you want to send a welcome email
            'user_type': 'Website User',
            'roles': [{'role': 'Tamkin Dashboard User'}]
        })
        user.insert(ignore_permissions=True)
        tamkin_user = frappe.get_doc({
            'doctype': 'Tamkin User',
            'owner': user.get('name'),
            'user': user.name,
            'phone': phone,
            'registration_method': 'mobile',
        })
        tamkin_user.insert(ignore_permissions=True)

        # set default package for the user
        if frappe.db.exists('Packages', {'is_free': True}):
            selected_package = frappe.get_doc('Packages', {'is_free': True})
            package_subscription_period = "Yearly" # [Monthly, Yearly]
            package_subscription_date = datetime.today().date()
            package_expiry_date = getPackageExpiryDate(package_subscription_period)

            tamkin_user.package = selected_package.get("name")
            tamkin_user.package_expiry_date = package_expiry_date
            tamkin_user.package_subscription_date = package_subscription_date
            tamkin_user.package_subscription_period = package_subscription_period
            # Save and submit the Order
            tamkin_user.save(ignore_permissions=True)
            # loop over selected_package skin_items to add them to User Skin Item
            for skin_item in selected_package.get("skin_items"):
                # check if this skin item is not purchased already so not to be added once by purchase and again by package
                if frappe.db.exists('User Skin Item', {'user': tamkin_user.get("name"), 'skin_item': skin_item.get("skin_item")}):
                    continue
                user_skin_item = frappe.new_doc('User Skin Item')
                user_skin_item.user = tamkin_user.get("name")
                user_skin_item.skin_item = skin_item.get("skin_item")
                user_skin_item.ownership_method = 'In Package'
                user_skin_item.save(ignore_permissions=True)

            c_i = 0
            for character in selected_package.get("characters"):
                # check if this character is not purchased already so not to be added once by purchase and again by package
                if frappe.db.exists('User Character', {'user': tamkin_user.get("name"), 'character': character.get("character")}):
                    continue
                user_character = frappe.new_doc('User Character')
                user_character.user = tamkin_user.get("name")
                user_character.character = character.get("character")
                user_character.ownership_method = 'In Package'
                user_character.selected = True if c_i == 0 else False
                user_character.save(ignore_permissions=True)
                
                # add default clothes to the bought character
                if frappe.db.exists('Skin Item', {'is_default_outfit': True}):
                    default_outfit = frappe.get_doc('Skin Item', {'is_default_outfit': True})
                    outfit_skins_names = [skin_item.get("skin_item") for skin_item in default_outfit.get("outfit_skins")]
                    persistClothes(outfit_skins_names, user_character.get("character"), persist_by='name', username=user.get("name"))
                c_i += 1

            frappe.db.commit()
            
        return _('User registered successfully')
    except Exception as e:
        frappe.db.rollback()
        return {'error': str(e)}
    
@frappe.whitelist(allow_guest=False, methods=['POST'])
def updateProfile(first_name, last_name, phone, country, mobile,company,company_no,city,state,postal_code,address_1,address_2=None): 
    # ,email
    if frappe.session.user == "Guest":
        return {'error': _("No username provided and no logged-in user found.")}
    username = frappe.session.user
    try:
        # Fetch the user document
        user_doc = frappe.get_doc('User', username)
        tamkin_user = frappe.db.exists('Tamkin User', {'user': username})
        if not tamkin_user:
            return {"error": "User not found"}
        tamkin_user = frappe.get_doc('Tamkin User', {'user': username})
        # Update fields
        frappe.db.begin()
        user_doc.first_name = first_name
        user_doc.last_name = last_name
        # user_doc.email = email
        tamkin_user.phone = phone
        tamkin_user.country = country
        tamkin_user.mobile = mobile
        tamkin_user.company = company
        tamkin_user.company_no = company_no
        tamkin_user.address_1 = address_1
        tamkin_user.address_2 = address_2
        tamkin_user.city = city
        tamkin_user.state = state
        tamkin_user.postal_code = postal_code
        
        # Save the changes
        user_doc.save(ignore_permissions=True)
        tamkin_user.save(ignore_permissions=True)
        frappe.db.commit()
        return 'User updated successfully'
    except Exception as e:
        frappe.db.rollback()
        return {"error": f"An error occurred: {str(e)}"}
    
@frappe.whitelist(allow_guest=False, methods=['POST'])
def updateUserImage():
    # Ensure there's a file in the request
    if 'avatar' not in frappe.request.files:
        return {"error": _('No file found.')}

    username = frappe.session.user
    if username == "Guest":
        return {"error": _('You must be logged in to update your profile.')}
    tamkin_user = frappe.db.exists('Tamkin User', {'user': username})
    if not tamkin_user:
        return {"error": "User not found"}
    tamkin_user = frappe.get_doc('Tamkin User', {'user': username})
    tamkin_user_name = tamkin_user.get("name")
    file = frappe.request.files['avatar']
    # Save the file to Frappe's File Doctype, which automatically saves it to the site's public files folder
    file_doc = save_file(file.filename, file.stream.read(), "Tamkin User", tamkin_user_name, is_private=False)

    # Update the user's image field with the file's URL
    frappe.db.set_value("Tamkin User", tamkin_user_name, "avatar", file_doc.file_url)
    frappe.db.commit()

    return file_doc.file_url

@frappe.whitelist(allow_guest=False, methods=['POST'])
def updateBilling(billing_mobile,billing_phone,billing_first_name,billing_last_name,billing_company,billing_company_no,billing_country,billing_city,billing_state,billing_postal_code,billing_address_1,billing_address_2=None):
    username = frappe.session.user
    try:
        # Fetch the user document
        tamkin_user = frappe.db.exists('Tamkin User', {'user': username})
        if not tamkin_user:
            return {"error": "User not found"}
        tamkin_user = frappe.get_doc('Tamkin User', {'user': username})
        # Update fields
        tamkin_user.billing_mobile = billing_mobile
        tamkin_user.billing_phone = billing_phone
        tamkin_user.billing_first_name = billing_first_name
        tamkin_user.billing_last_name = billing_last_name
        tamkin_user.billing_company = billing_company
        tamkin_user.billing_company_no = billing_company_no
        tamkin_user.billing_country = billing_country
        tamkin_user.billing_address_1 = billing_address_1
        tamkin_user.billing_address_2 = billing_address_2
        tamkin_user.billing_city = billing_city
        tamkin_user.billing_state = billing_state
        tamkin_user.billing_postal_code = billing_postal_code
        # Save the changes
        tamkin_user.save(ignore_permissions=True)
        
        return 'User updated successfully'
    except Exception as e:
        return {"error": f"An error occurred: {str(e)}"}

@frappe.whitelist(allow_guest=False, methods=['POST'])
def updatePassword(old_password, new_password, confirm_password):
    # Get the current session user
    username = frappe.session.user
    # Check if the session user is a guest, which should not happen due to the allow_guest=False
    if username == "Guest":
        return {'error': _("No username provided and no logged-in user found.")}
    # Ensure the new passwords match
    if new_password != confirm_password:
        return {'error': _("New password and confirmation do not match.")}
    if not is_password_strong(new_password):
        return {'error': _('Password strength is insufficient. Minimum 8 characters. Include symbols, numbers, and capital letters.')}

    try:
        # Use check_password to verify the old password
        frappe.utils.password.check_password(username, old_password)
    except frappe.exceptions.AuthenticationError:
        return {'error': 'Old password is incorrect.'}

    # Update the password
    try:
        frappe.utils.password.update_password(username, new_password)
        frappe.db.commit()  # Make sure to commit the change as frappe.utils.password.update_password doesn't do it
        return 'Password updated successfully.'
    except Exception as e:
        return {"error": f"An error occurred: {str(e)}"}
    
def formatPaymentMethods(payment_methods):
    formatted_payment_methods = []
    for method in payment_methods:
        new_method = formatPaymentMethod(method)
        formatted_payment_methods.append(new_method)
    return formatted_payment_methods
def formatPaymentMethod(method):
    payment_type = method.get("type") # Visa, Mastercard
    card_number = method.get("card_number", "")
    masked_card_number = "×" * (len(card_number) - 3) + card_number[-3:]
    new_method = {"id": method.get("id"), "type": payment_type, "card_number": masked_card_number}
    return new_method

@frappe.whitelist(allow_guest=False)
def getUserCarts():
    try:
        username = frappe.session.user
        tamkin_user = frappe.db.exists('Tamkin User', {'user': username})
        if not tamkin_user:
            return {"error": "User not found"}
        tamkin_user = frappe.get_doc('Tamkin User', {'user': username})
        return {'data': formatCartItems(tamkin_user.get("carts")), 'total_cost': calculateTotalCartCost(tamkin_user)}
    except Exception as e:
        return {"error": f"An error occurred: {str(e)}"}
        
@frappe.whitelist(allow_guest=False, methods=['POST'])
def addCartItem():
    username = frappe.session.user
    cart_data = frappe.local.form_dict
    tamkin_user = frappe.db.exists('Tamkin User', {'user': username})
    if not tamkin_user:
        return {"error": "User not found"}
    tamkin_user = frappe.get_doc('Tamkin User', {'user': username})
    
    try:
        frappe.db.begin()
        user_carts = tamkin_user.get("carts")
        new_cart_id = str(uuid.uuid4())
        if cart_data.get("item_doc") == 'Skin Item' or cart_data.get("item_doc") == 'Character':
            existing_item = next((item for item in user_carts if item.get("item_doc") == cart_data.get("item_doc") and item.get("item_name") == cart_data.get("item_name")), None)
            if existing_item:
                return {"error": f"{cart_data.get('item_title')} is already in your cart"}
            if not cart_data.get("item_name") or not cart_data.get("item_title") or cart_data.get("cost") is None or not cart_data.get("item_doc"):
                return {"error": "Fill All Fields Please!"}
            cart_item = {
                "id": new_cart_id,
                "currency": 'Coin',
                "item_doc": cart_data.get("item_doc"),
                "item_name": cart_data.get("item_name"),
                "item_title": cart_data.get("item_title"),
                "cost": cart_data.get("cost"),
                "quantity": 1,
                "image": cart_data.get("image"),
                "category_title": cart_data.get("category_title"),
                "category_image": cart_data.get("category_image"),
                "created_at": time.time(),
                "details": json.dumps(cart_data),
            }
        elif cart_data.get("item_doc") == 'Custom Character':
            if not cart_data.get("text") or not cart_data.get("age") or not cart_data.get("gender") or not cart_data.get("cost") or not cart_data.get("description"):
                return {"error": "Fill All Fields Please!"}
            custom_char = frappe.new_doc('Custom Character')
            custom_char.owner = tamkin_user.get("name")
            custom_char.text = cart_data.get("text")
            custom_char.age = cart_data.get("age")
            custom_char.gender = cart_data.get("gender")
            custom_char.cost = cart_data.get("cost")
            custom_char.description = cart_data.get("description")
            custom_char.save(ignore_permissions=True)
            # Ensure there's a file in the request
            if cart_data.get('images'):
                # json decode request base64 images and then decode to file
                images = json.loads(cart_data.get('images'))
                # images = cart_data.get('images')
                if not isinstance(images, list):
                    images = [images]
                for base64_file in images:
                    # file = decode_base64(base64_file)   
                    # if binary
                    # file_doc = save_file(file.filename, file.stream.read(), "Custom Character", custom_char.get('name'), is_private=False)
                    # if base64
                    hash = frappe.generate_hash()
                    content_type = get_content_type_from_base64(base64_file)
                    filename = get_random_filename(content_type=content_type)
                    file_doc = save_file(filename, base64_file, "Custom Character", custom_char.get('name'), decode=True, is_private=False)
                    custom_char.append('images',{
                        'id': hash,
                        'image': file_doc.file_url
                    })
                custom_char.save(ignore_permissions=True)

            new_data = dict(cart_data)
            if 'images' in new_data:
                del new_data['images']
            # save without images because gives error size exceeded details field limit
            json_data = json.dumps(new_data)

            cart_item = {
                "id": new_cart_id,
                "currency": 'Coin',
                "item_doc": cart_data.get("item_doc"),
                "item_name": custom_char.get("name"),
                "cost": cart_data.get("cost"),
                "quantity": 1,
                "created_at": time.time(),
                "details": json_data,
            }
        # append
        tamkin_user.append("carts", cart_item)
        # prepend
        # user_carts.insert(0, cart_item)
        # tamkin_user.set("carts", user_carts)
        tamkin_user.save(ignore_permissions=True)
        frappe.db.commit()
        return {'data': formatCartItems(tamkin_user.get("carts")), 'total_cost': calculateTotalCartCost(tamkin_user)}
    except Exception as e:
        frappe.db.rollback()
        return {"error": f"An error occurred: {str(e)}"}

def decode_base64(base64_string):
    # Add padding if needed
    # padding = '=' * (4 - len(base64_string) % 4) if len(base64_string) % 4 != 0 else ''
    # base64_string += padding
    # Decode base64 data
    decoded_data = base64.b64decode(base64_string)
    return decoded_data

def get_content_type_from_base64(base64_data):
    try:
        # Check if the base64 data starts with the expected prefix
        if not base64_data.startswith("data:image/"):
            raise ValueError("Invalid base64 data prefix")

        image_prefix = base64_data.split(";")[0].split(":")[1]
        return image_prefix
    except (ValueError, IndexError):
        # Handle the case where the base64 data has no valid prefix or encounters other errors
        return 'image/png'

def get_file_extension_from_base64(base64_data):
    try:
        # Check if the base64 data starts with the expected prefix
        if not base64_data.startswith("data:image/"):
            raise ValueError("Invalid base64 data prefix")
        image_prefix = base64_data.split(";")[0].split(":")[1]
        image_type = image_prefix.split("/")[1] if "/" in image_prefix else None
        extension_mapping = {"png": "png","jpeg": "jpg","jpg": "jpg","gif": "gif","bmp": "bmp","tiff": "tiff","webp": "webp","svg+xml": "svg","ico": "ico","apng": "apng","x-icon": "ico","vnd.microsoft.icon": "ico","jpeg+xml": "jp2","png+xml": "jp2","image/jp2": "jp2",}
        file_extension = extension_mapping.get(image_type.lower())
        return file_extension
    except (ValueError, IndexError):
        # Handle the case where the base64 data has no valid prefix or encounters other errors
        return 'png'


def formatCartItems(cart_items):
    new_items = []
    for item in cart_items:
        # new_item = {**(item.as_dict())}
        new_item = {
            "id": item.get("id"),
            "currency": item.get("currency"),
            "item_doc": item.get("item_doc"),
            "item_name": item.get("item_name"),
            "item_title": item.get("item_title"),
            "cost": item.get("cost"),
            "quantity": item.get("quantity"),
            "image": item.get("image"),
            "category_title": item.get("category_title"),
            "category_image": item.get("category_image"),
            "created_at": item.get("created_at"),
            "details": json.loads(item.get("details", '{}')),
        }
        if item.get('item_doc') == 'Custom Character':
            custom_char = frappe.get_doc('Custom Character', item.get('item_name'))
            new_item["item_title"] = custom_char.get("text")
            new_item["category_title"] = item.get('item_doc')
            new_item["custom_character"] = {
                "name": custom_char.get("name"),
                "text": custom_char.get("text"),
                "age": custom_char.get("age"),
                "gender": custom_char.get("gender"),
                "description": custom_char.get("description"),
                "images": [{'id': img.get('id'), 'image': img.get('image')} for img in custom_char.get("images")],

            }
        new_items.insert(0, new_item)
    return new_items
    return sorted(new_items, key=lambda x: x["created_at"], reverse=True)
            

@frappe.whitelist(allow_guest=False, methods=['POST'])
def editCustomCharacter():
    try:
        username = frappe.session.user
        data = frappe.local.form_dict
        tamkin_user = frappe.db.exists('Tamkin User', {'user': username})
        if not tamkin_user:
            return {"error": "User not found"}
        tamkin_user = frappe.get_doc('Tamkin User', {'user': username})
        
        custom_char = frappe.get_doc("Custom Character", data.get("name"))
        if not custom_char:
            return {"error": "Character not found"}
        custom_char.text = data.get("text")
        custom_char.gender = data.get("gender")
        custom_char.age = data.get("age")
        custom_char.description = data.get("description")
        # Clear existing child table entries
        custom_char.set("images", [])
        if data.get('images'):
            # json decode request base64 images and then decode to file
            images = json.loads(data.get('images'))
            if not isinstance(images, list):
                images = [images]
            for base64_file in images:
                hash = frappe.generate_hash()
                content_type = get_content_type_from_base64(base64_file)
                filename = get_random_filename(content_type=content_type)
                file_doc = save_file(filename, base64_file, "Custom Character", custom_char.get('name'), decode=True, is_private=False)
                custom_char.append('images',{
                    'id': hash,
                    'image': file_doc.file_url
                })
        custom_char.save(ignore_permissions=True)
        frappe.db.commit()
        return {'data': formatCartItems(tamkin_user.get("carts")), 'total_cost': calculateTotalCartCost(tamkin_user)}
    except Exception as e:
        frappe.db.rollback()
        return {"error": f"An error occurred: {e}"}
    

def calculateTotalCartCost(tamkin_user):
    cart_items = tamkin_user.get("carts")
    total_cost = sum(item.get("cost", 0) for item in cart_items)
    return total_cost

@frappe.whitelist(allow_guest=False, methods=['POST'])
def deleteCartItem(id):
    try:
        username = frappe.session.user
        tamkin_user = frappe.db.exists('Tamkin User', {'user': username})
        if not tamkin_user:
            return {"error": "User not found"}
        tamkin_user = frappe.get_doc('Tamkin User', {'user': username})
        cart_to_delete = None
        for cart in tamkin_user.carts:
            if cart.get('id') == id:
                cart_to_delete = cart
                break
        if cart_to_delete:
            tamkin_user.carts.remove(cart_to_delete)
            tamkin_user.save(ignore_permissions=True)
            frappe.db.commit()
            return {'data': formatCartItems(tamkin_user.get("carts")), 'total_cost': calculateTotalCartCost(tamkin_user)}
        else:
            return {"error": 'Cart item with the specified id not found.'}
    except Exception as e:
        return {"error": f"An error occurred: {e}"}
    
@frappe.whitelist(allow_guest=False, methods=['POST'])
def addPaymentMethod():
    try:
        payment_method_data = frappe.local.form_dict
        # user_doc = frappe.get_doc("User", frappe.session.user)
        username = frappe.session.user
        tamkin_user = frappe.db.exists('Tamkin User', {'user': username})
        if not tamkin_user:
            return {"error": "User not found"}
        tamkin_user = frappe.get_doc('Tamkin User', {'user': username})
        if not payment_method_data.get("card_number") or not payment_method_data.get("cvv") or not payment_method_data.get("expiry_date") or not payment_method_data.get("card_holder_name"):
            return {"error": "Fill All Fields Please!"}
        
        new_payment_method_id = str(uuid.uuid4())
        new_method = {
            "card_number": payment_method_data.get("card_number"),
            "cvv": payment_method_data.get("cvv"),
            "expiry_date": payment_method_data.get("expiry_date"),
            "card_holder_name": payment_method_data.get("card_holder_name"),
            "type": getCardProvider(payment_method_data.get("card_number")),
            "id": new_payment_method_id,
        }
        tamkin_user.append("payment_methods", {
            "doctype": "Payment Method",
            **new_method
        })
        tamkin_user.save(ignore_permissions=True)
        # tamkin_user.reload()
        # new_payment_method_id = tamkin_user.payment_methods[-1].get('id')
        # new_method['id'] = new_payment_method_id
        return {'data': formatPaymentMethod(new_method)}
    except Exception as e:
        return {"error": f"An error occurred: {str(e)}"}
        
@frappe.whitelist(allow_guest=False, methods=['POST'])
def deletePaymentMethod(id):
    try:
        username = frappe.session.user
        tamkin_user = frappe.db.exists('Tamkin User', {'user': username})
        if not tamkin_user:
            return {"error": "User not found"}
        tamkin_user = frappe.get_doc('Tamkin User', {'user': username})
        # if not payment_method_data.get("card_number") or not payment_method_data.get("cvv") or not payment_method_data.get("expiry_date") or not payment_method_data.get("card_holder_name"):
            # return {"error": "Fill All Fields Please!"}
    
        payment_method_to_delete = None
        for payment_method in tamkin_user.payment_methods:
            if payment_method.get('id') == id:
                payment_method_to_delete = payment_method
                break
        if payment_method_to_delete:
            tamkin_user.payment_methods.remove(payment_method_to_delete)
            tamkin_user.save(ignore_permissions=True)
            frappe.db.commit()
            return 'Payment method deleted successfully.'
        else:
            return {"error": 'Payment method with the specified id not found.'}
    except Exception as e:
        return {"error": f"An error occurred: {e}"}
    
def getCardProvider(card_number):
    # Removing spaces or hyphens that might format the card number
    card_number = re.sub(r"[ -]", "", card_number)
    # Define patterns for different card providers
    visa_pattern = r"^4"
    mastercard_pattern = r"^(5[1-5]|222[1-9]|22[3-9][0-9]|2[3-6][0-9]{2}|27[01][0-9]|2720)"
    amex_pattern = r"^3[47]"
    if re.match(visa_pattern, card_number):
        return 'Visa'
    elif re.match(mastercard_pattern, card_number):
        return 'Mastercard'
    elif re.match(amex_pattern, card_number):
        return 'American Express'
    else:
        return 'Unknown'

def sendNotification(data):
    try:
        # create Dashboard Notification
        notification = frappe.get_doc({
            "doctype": "Dashboard Notification",
            "user": data.get("user"),
            "title": data.get("title"),
            "message": data.get("message"),
            "type": data.get("type"),
            "details": data.get("details")
        }).insert(ignore_permissions=True)
        frappe.db.commit()
        return notification
    except Exception as e:
        return {"error": f"An error occurred: {str(e)}"}

# create getSkinItems function to get Skin Item fields=["name","text","category","cost","image","file"]
@frappe.whitelist(allow_guest=False)
def getCoinStoreItems():
    try:
        username = frappe.session.user
        tamkin_user = frappe.db.exists('Tamkin User', {'user': username})
        if not tamkin_user:
            return {"error": "User not found"}
        tamkin_user = frappe.get_doc('Tamkin User', {'user': username})
        coin_store_items = frappe.get_all('Coin Store Item', fields=["name","coins_count","cost","offer_cost","currency","image"])
        formatted_items = []
        for item in coin_store_items:
            formatted_item = {
                "name": item.get("name"),
                "coins_count": item.get("coins_count"),
                # "offer_cost": item.get("offer_cost"),
                "currency": item.get("currency"),
                "image": item.get("image"),
                "cost": item.get("cost"),
                "new_cost": item.get("cost"),
                "has_discount": False
            }
            # global discount
            if item.get("offer_cost"):
                formatted_item["new_cost"] = item.get("offer_cost")
                formatted_item["has_discount"] = True
            # specific user discount
            user_discounts = frappe.get_all('User Discount', filters={'parent': item.get("name"), 'user': tamkin_user.get("name")}, fields=["user","cost"])
            if user_discounts:
                user_discount = user_discounts[0]
                if user_discount:
                    formatted_item["new_cost"] = user_discount.get("cost")
                    formatted_item["has_discount"] = True
            formatted_items.append(formatted_item)

        return formatted_items
    except Exception as e:
        return {"error": f"An error occurred: {str(e)}"}
    
@frappe.whitelist(allow_guest=True)
def getSkinItemsAndCharacters():
    try:
        # return skin items based on tamkin user currently selected character
        username = frappe.session.user
        tamkin_user = None
        if username and not username == "Guest":
            tamkin_user = frappe.db.exists('Tamkin User', {'user': username})
            if not tamkin_user:
                return {"error": "User not found"}
            tamkin_user = frappe.get_doc('Tamkin User', {'user': username})
            
        
        active_character = getActiveCharacter(tamkin_user)
        active_character_name = active_character.get('character') if active_character else None
        data = {'skin_items': {}, 'characters': [], 'active_character': active_character_name}
        skin_items = frappe.get_all('Skin Item', fields=["name","code","is_default_outfit","can_be_unweared","text","category","cost","offer_cost","image","file"])
        categories = frappe.get_all('Skin Category', fields=["name","text","file"])
        for skin_item in skin_items:
            category_name = skin_item.get("category")
            allowed_characters = frappe.get_all('Character Link', filters={'parent': skin_item.get("name")}, pluck="character")
            # get items only allowed for the selected character
            if active_character_name and active_character_name not in allowed_characters:
                continue
            
            formatted_item = formatSkinItem(skin_item, tamkin_user, all_skin_items = skin_items)
            # data['skin_items'].append(formatted_item)

            skin_item_category = next((category for category in categories if category.get("name") == category_name), None)
            if category_name not in data['skin_items']:
                data['skin_items'][category_name] = {'category': skin_item_category, 'items': [formatted_item]}
            else:
                data['skin_items'][category_name]['items'].append(formatted_item)
        data['skin_items'] = data['skin_items'].values()
        # characters
        characters = frappe.get_all('Character', fields=["name","text","cost","offer_cost","image","file"])
        # for guest users
        free_package = None
        if frappe.db.exists('Packages', {'is_free': True}):
            free_package = frappe.get_doc('Packages', {'is_free': True})
        if frappe.db.exists('Skin Item', {'is_default_outfit': True}):
            default_outfit = frappe.get_doc('Skin Item', {'is_default_outfit': True})
            default_outfit_skins_names = [skin_item.get("skin_item") for skin_item in default_outfit.get("outfit_skins")]
        data['characters'] = [formatSkinItem(item, tamkin_user, 'character', all_skin_items = skin_items, active_character_name = active_character_name, free_package = free_package, default_outfit_skins_names = default_outfit_skins_names) for item in characters]
        
        return data
    except Exception as e:
        return {"error": f"An error occurred: {str(e)}"}
def formatSkinItem(item, tamkin_user=None, type_key='skin_item', all_skin_items = None, active_character_name = None, free_package = None, default_outfit_skins_names = None):
    username = tamkin_user.get('name') if tamkin_user else None
    formatted_item = {
        "name": item.get("name"),
        "text": item.get("text"),
        "image": item.get("image"),
        "category": item.get("category"),
        "file": item.get("file"),
        "cost": item.get("cost"),
        "new_cost": item.get("cost"),
        "has_discount": False,
        "status": None,
        # "user_ownership": None,
    }
    # get skins of an outfit
    if type_key == 'skin_item':
        formatted_item["category"] = item.get("category")
        formatted_item["code"] = item.get("code")
        formatted_item["is_default_outfit"] = item.get("is_default_outfit")
        formatted_item["can_be_unweared"] = item.get("can_be_unweared")
        formatted_item["outfit_skins"] = []
        # ?take care, outfit category name should persist as 'Outfit'
        # if: to reduce db queries
        if item.get("category") == "Outfit":
            outfit_skins_names = frappe.get_all("Skin Item Link",
                    pluck="skin_item",
                    filters={"parent": item.get("name")})
            if outfit_skins_names:
                outfit_skins = [item for item in all_skin_items if item.get('name') in outfit_skins_names]
                formatted_item["outfit_skins"] = outfit_skins
    else:
        formatted_item["selected"] = True if item.get("name") == active_character_name else False
        formatted_item["weared_clothes"] = []

    # check if there is a discount for this item
    #?take care, this will give false if the offer_cost is 0, meaning if item is free, no discount will be applied
    if item.get("offer_cost"):
        formatted_item["new_cost"] = item.get("offer_cost")
        formatted_item["has_discount"] = True
    
    user_discounts = frappe.get_all('User Discount', filters={'parent': item.get("name"), 'user': username}, fields=["user","cost"])
    if user_discounts:
        user_discount = user_discounts[0]
        if user_discount:
            formatted_item["new_cost"] = user_discount.get("cost")
            formatted_item["has_discount"] = True
   
    doc_name = "User Character" if type_key == 'character' else "User Skin Item"
    bought_item = frappe.db.exists(doc_name, {'user': username, type_key: item.get("name")})
    if bought_item:
        bought_item = frappe.get_doc(doc_name, {'user': username, type_key: item.get("name")})
        formatted_item["status"] = bought_item.get("ownership_method")
        # formatted_item["user_ownership"] = bought_item
        if type_key == 'character':
            formatted_item["dd"] = {"bought_item": bought_item}
            weared_skins_names = [ item.get("skin_item") for item in bought_item.get('skin_settings') ]
            formatted_item["weared_clothes"] = [item for item in all_skin_items if item.get('name') in weared_skins_names]
    
    # if no user (guest) is logged in, return the characters of the free package with the default outfit, to let guest try clothes
    if not username and type_key == 'character' and free_package:
        free_characters = free_package.get("characters")
        # check item.name in free_characters.character
        for character in free_characters:
            if item.get('name') == character.get('character'):
                formatted_item["selected"] = True
                formatted_item["status"] = "In Package"
                formatted_item["weared_clothes"] = [item for item in all_skin_items if item.get('name') in default_outfit_skins_names]
                break # set this for one character
    return formatted_item
@frappe.whitelist(allow_guest=False, methods=['POST'])
def createOrder(selected_coin_items = []):
    try:
        # return frappe.local.form_dict
        order_data = frappe.local.form_dict
        username = frappe.session.user
        user_doc = frappe.get_doc("User", username)
        tamkin_user = frappe.db.exists('Tamkin User', {'user': username})
        if not tamkin_user:
            return {"error": "User not found"}
        tamkin_user = frappe.get_doc('Tamkin User', {'user': username})
        resp = {}
        notification = {"user": tamkin_user.get("name")}
        
        frappe.db.begin()

        if not order_data.get("type"):
            return {"error": "Fill All Fields Please!"}
        if order_data.get("type") in ['Coins', 'Package']:
            if not order_data.get("payment_method_type") or not order_data.get("payment_method"):
                return {"error": "Fill All Fields Please!"}
            if order_data.get("payment_method") == 'new':
                if (not order_data.get("card_number") or not order_data.get("cvv") or not order_data.get("expiry_date") or not order_data.get("card_holder_name")):
                    return {"error": "Fill All Card Fields Please!"}
                selected_payment_method = {
                    "card_number": order_data.get("card_number"),
                    "cvv": order_data.get("cvv"),
                    "expiry_date": order_data.get("expiry_date"),
                    "card_holder_name": order_data.get("card_holder_name"),
                    "type": getCardProvider(order_data.get("card_number")),
                    "id": str(uuid.uuid4()),
                }
                if order_data.get("save_card"):
                    tamkin_user.append("payment_methods", {
                        "doctype": "Payment Method",
                        **selected_payment_method
                    })
            else:
                selected_payment_method = None
                for payment_method in tamkin_user.payment_methods:
                    if payment_method.get('id') == order_data.get("payment_method"):
                        selected_payment_method = {
                            'name': payment_method.get("name"),
                            'id': payment_method.get("id"),
                            'type': payment_method.get("type"),
                            'cvv': payment_method.get("cvv"),
                            'card_number': payment_method.get("card_number"),
                            'card_holder_name': payment_method.get("card_holder_name"),
                            'expiry_date': payment_method.get("expiry_date"),
                        }
                        break
            if not selected_payment_method:
                return {"error": "Please select a payment method"}
        
            # initiate an order
            order = frappe.new_doc('Order')
            order.user = tamkin_user.get("name")
            order.type = order_data.get("type")
            order.currency = user_doc.get("currency")
            order.status = 'Complete' # [Pending, Rejected, Complete]
            order.paid = True
            order.payment_method_type = order_data.get("payment_method_type")
            order.payment_details = json.dumps(selected_payment_method)
            if order_data.get("type") == 'Package':
                if not order_data.get("selected_package"):
                    return {"error": "No package selected!"}
                if order_data.get("package_subscription_period") not in ['Monthly', 'Yearly']:
                    return {"error": "Please select package subscription period whether Monthly or Yearly!"}
                selected_package = frappe.get_doc('Packages', order_data.get("selected_package"))
                if not selected_package:
                    return {"error": "Invalid package!"}
                package_subscription_period = order_data.get("package_subscription_period") # [Monthly, Yearly]
                period_cost = 'cost_per_month' if package_subscription_period == 'Monthly' else 'cost_per_year'
                package_subscription_date = datetime.today().date()
                package_expiry_date = getPackageExpiryDate(package_subscription_period)
                # package_expiry_date = package_expiry_date.strftime("%Y-%m-%d")
                order.cost = selected_package.get(period_cost)
                # Add items to the Order
                save_selected_package = {
                    "name": selected_package.get("name"),
                    "title": selected_package.get("title"),
                    "cost_per_month": selected_package.get("cost_per_month"),
                    "cost_per_year": selected_package.get("cost_per_year"),
                    "features_in": selected_package.get("features_in"),
                    "image": selected_package.get("image"),
                    "package_subscription_date": package_subscription_date.strftime("%Y-%m-%d"),
                    "package_expiry_date": package_expiry_date.strftime("%Y-%m-%d"),
                    "package_subscription_period": package_subscription_period,
                    "cost": order.cost

                }
                order.append('items', {
                    'item_doc': 'Packages',
                    'item_name': order_data.get("selected_package"),
                    'item_title': selected_package.get("title") + " Package",
                    'image': selected_package.get("image"),
                    'category_title': 'Packages',
                    'quantity': 1,
                    'cost': order.cost,
                    "package_subscription_date": package_subscription_date,
                    "package_expiry_date": package_expiry_date,
                    "package_subscription_period": package_subscription_period,
                    'details': json.dumps(save_selected_package)
                })
                # old_package = tamkin_user.package
                tamkin_user.package = selected_package.get("name")
                tamkin_user.package_expiry_date = package_expiry_date
                tamkin_user.package_subscription_date = package_subscription_date
                tamkin_user.package_subscription_period = package_subscription_period
                
                notification["title"] = _("Package Upgrade")
                notification["message"] = _("Your package has been upgraded to") + " " + selected_package.get("title")
                notification["type"] = "Package Upgrade"
                # Save and submit the Order
                tamkin_user.save(ignore_permissions=True)
                order.save(ignore_permissions=True)
                # loop over selected_package skin_items to add them to User Skin Item
                for skin_item in selected_package.get("skin_items"):
                    # check if this skin item is not purchased already so not to be added once by purchase and again by package
                    if frappe.db.exists('User Skin Item', {'user': tamkin_user.get("name"), 'skin_item': skin_item.get("skin_item")}):
                        continue
                    user_skin_item = frappe.new_doc('User Skin Item')
                    user_skin_item.user = tamkin_user.get("name")
                    user_skin_item.skin_item = skin_item.get("skin_item")
                    user_skin_item.ownership_method = 'In Package'
                    user_skin_item.save(ignore_permissions=True)

                for character in selected_package.get("characters"):
                    # check if this character is not purchased already so not to be added once by purchase and again by package
                    if frappe.db.exists('User Character', {'user': tamkin_user.get("name"), 'character': character.get("character")}):
                        continue
                    user_character = frappe.new_doc('User Character')
                    user_character.user = tamkin_user.get("name")
                    user_character.character = character.get("character")
                    user_character.ownership_method = 'In Package'
                    user_character.save(ignore_permissions=True)
                    # add default clothes to the bought character
                    if frappe.db.exists('Skin Item', {'is_default_outfit': True}):
                        default_outfit = frappe.get_doc('Skin Item', {'is_default_outfit': True})
                        outfit_skins_names = [skin_item.get("skin_item") for skin_item in default_outfit.get("outfit_skins")]
                        persistClothes(outfit_skins_names, user_character.get("character"), persist_by='name')
                # end if order is package
            elif order_data.get("type") == 'Coins':
                if not order_data.get("selected_coin_items"):
                    return {"error": "Please select at least one item!"}
                
                try:
                    selected_coin_items = json.loads(order_data.get("selected_coin_items"))
                except json.JSONDecodeError as e:
                    return {"error": f"An error occurred when parsing your coin items: {str(e)}"}
                total_cost = 0
                total_balance = 0
                for item in selected_coin_items:
                    item_quantity = int(item.get("quantity"))
                    item_cost = float(item.get("cost"))
                    item_coins = int(item.get("coins_count"))
                    item_total_cost = item_cost * item_quantity
                    total_cost += item_total_cost
                    item_total_balance = item_coins * item_quantity
                    total_balance += item_total_balance
                    order.append('items', {
                        'item_doc': 'Coin Store Item',
                        'item_name': item.get("name"),
                        'item_title': item_coins,
                        'quantity': int(item.get("quantity")),
                        'cost': item.get("cost"),
                        'details': json.dumps(item)
                    })
                tamkin_user.coins_balance += total_balance
                order.cost = total_cost
                order.added_coins = total_balance
                resp['coins_balance'] = tamkin_user.coins_balance
                resp['order_data'] = order_data

                notification["title"] = _("Coins Purchase")
                notification["message"] = _("Your coins has been added successfully")
                notification["type"] = "Coins Purchase"
                # Save and submit the Order
                tamkin_user.save(ignore_permissions=True)
                order.save(ignore_permissions=True)
        elif order_data.get("type") == 'Market':
            # check if there are items in the cart
            if not tamkin_user.get("carts"):
                return {"error": "Cart is empty!"}
            total_cost = calculateTotalCartCost(tamkin_user)
            user_balance = tamkin_user.get("coins_balance")
            if total_cost > user_balance:
                return {"error": "Insufficient balance!"}
            # initiate an order
            order = frappe.new_doc('Order')
            order.user = tamkin_user.get("name")
            order.type = order_data.get("type")
            order.currency = 'Coin'
            order.status = 'Complete' # [Pending, Rejected, Complete]
            order.paid = True
            order.payment_method_type = 'Coins'
            order.cost = total_cost
            for item in formatCartItems(tamkin_user.get("carts")):
                order.append('items', {
                    'item_doc': item.get("item_doc"),
                    'item_name': item.get("item_name"),
                    'item_title': item.get("item_title"),
                    'image': item.get("image"),
                    'category_title': item.get("category_title"),
                    'category_image': item.get("category_image"),
                    'quantity': int(item.get("quantity")),
                    'cost': item.get("cost"),
                    'details': json.dumps(item)
                })
                order.save(ignore_permissions=True)
                # add bought skin items to user skin_items
                if item.get("item_doc") == 'Skin Item':
                    user_skin_item = frappe.new_doc('User Skin Item')
                    user_skin_item.user = tamkin_user.get("name")
                    user_skin_item.order = order.get("name")
                    user_skin_item.skin_item = item.get("item_name")
                    user_skin_item.ownership_method = 'Purchased'
                    user_skin_item.save(ignore_permissions=True)
                if item.get("item_doc") == 'Character':
                    user_character = frappe.new_doc('User Character')
                    user_character.user = tamkin_user.get("name")
                    user_character.order = order.get("name")
                    user_character.character = item.get("item_name")
                    user_character.ownership_method = 'Purchased'
                    user_character.save(ignore_permissions=True)
                    
                    # add default clothes to the bought character
                    if frappe.db.exists('Skin Item', {'is_default_outfit': True}):
                        default_outfit = frappe.get_doc('Skin Item', {'is_default_outfit': True})
                        outfit_skins_names = [skin_item.get("skin_item") for skin_item in default_outfit.get("outfit_skins")]
                        persistClothes(outfit_skins_names, user_character.get("character"), persist_by='name')
                # check if item_doc is Custom Character and if so, set order field of Custom Character as order name
                if item.get("item_doc") == 'Custom Character':
                    custom_character = frappe.get_doc('Custom Character', item.get("item_name"))
                    custom_character.order = order.get("name")
                    custom_character.save(ignore_permissions=True)


            tamkin_user.set("carts", [])
            tamkin_user.coins_balance -= int(total_cost)
            resp['coins_balance'] = tamkin_user.coins_balance

            notification["title"] = _("Market Purchase")
            notification["message"] = _("New order added")
            notification["type"] = "Market Purchase"
            # Save and submit the Order
            tamkin_user.save(ignore_permissions=True)
        try:
            # append order name to notification message
            notification['message'] = notification['message'] + ". Order #" + str(order.get('name'))
            notification['details'] = json.dumps({'order_name': order.get('name'), 'order_type': order.get('type')})
            sendNotification(notification)
        except Exception as e:
            pass

        frappe.db.commit()
        resp['order_id'] = order.get('name')
       
        return resp
    except Exception as e:
        # rollback
        frappe.db.rollback()
        return {"error": f"An error occurred: {str(e)}"}
   
def getPackageExpiryDate(subscription_period='Monthly', subscription_date=None):
    if not subscription_date:
        subscription_date = datetime.now()
    if subscription_period == 'Monthly':
        return subscription_date + relativedelta(months=+1)
    elif subscription_period == 'Yearly':
        return subscription_date + relativedelta(years=+1)
@frappe.whitelist(allow_guest=False)
def getUserOrders(ordername=None, order_type=None, page=1, page_length=10):
    try:
        username = frappe.session.user
        tamkin_user = frappe.db.exists('Tamkin User', {'user': username})
        if not tamkin_user:
            return {"error": "User not found"}
        tamkin_user = frappe.get_doc('Tamkin User', {'user': username})
        # Get orders
        filters = {'user': tamkin_user.get("name")}
        fields = ["name","creation","user","cost","added_coins","currency","type","paid","payment_method_type","status","payment_details","items"]
        if ordername:
            filters['name'] = ordername
            orders = frappe.get_all('Order',  filters=filters, fields=fields)
            if len(orders) == 1:
                return {'order':formatOrder(orders[0])}
        else:
            if not order_type in ['Market', 'Coins', 'Package']:
                return {"error": "Please specify an order type"}
            page = int(page)
            page_length = int(page_length)
            start = (page - 1) * page_length
            # end = start + page_length
            filters['type'] = order_type
            
            total_count = frappe.db.count('Order', filters=filters)
            pages_count = math.ceil(total_count / page_length)
            
            orders = frappe.get_all('Order',  filters=filters, fields=fields, start=start, page_length=page_length)
            orders = [formatOrder(order) for order in orders]
                
        
        return {
            'orders': orders,
            'pages_count': pages_count,
            'total_count': total_count,
            'page': page,
            'page_length': page_length
        }
    except Exception as e:
        return {"error": f"An error occurred: {e}"}
    
def formatOrder(order):
    order_items = frappe.get_all('Order Item', filters={'parent': order.get('name')}, fields=["name","creation","item_doc","item_name","image","category_title","category_image","cost","details","quantity","item_title","package_subscription_period","package_subscription_date","package_expiry_date"])
    for item in order_items:
        # json decode the details
        item['details'] = json.loads(item.get('details', '{}'))

        if item.get('item_doc') == 'Custom Character':
            custom_char = frappe.get_doc('Custom Character', item.get('item_name'))
            item["custom_character"] = {
                "name": custom_char.get("name"),
                "text": custom_char.get("text"),
                "age": custom_char.get("age"),
                "gender": custom_char.get("gender"),
                "description": custom_char.get("description"),
                "status": custom_char.get("status"),
                "delivery_date": custom_char.get("delivery_date"),
                "images": [{'id': img.get('id'), 'image': img.get('image')} for img in custom_char.get("images")],
            }
        else:
            item['custom_character'] = None

    order['items'] = order_items
    try:
        payment_details = json.loads(order.get('payment_details', '{}'))
        order['payment_details'] = formatPaymentMethod(payment_details) if payment_details and payment_details.get('card_number') else None
    except Exception as e:
        payment_details = None
        
    return order
        
@frappe.whitelist(allow_guest=True)
def getTranslations(lang='ar'):
    translations = frappe.get_all('Translation',
                                   fields=["source_text", "translated_text"],
                                   filters={'language': lang})
    
    # Convert to a dictionary for easier use in the client
    translations_dict = {t['source_text']: t['translated_text'] for t in translations}
    return translations_dict

# words History
@frappe.whitelist(allow_guest=False)
def getWordsHistory():
    try:
        username = frappe.session.user
        tamkin_user = frappe.db.exists('Tamkin User', {'user': username})
        if not tamkin_user:
            return {"error": "User not found"}
        tamkin_user = frappe.get_doc('Tamkin User', {'user': username})
        # Retrieve data from the database
        data = frappe.db.sql("""
            SELECT
                DATE(date) AS day,
                WEEK(date) AS week,
                CONCAT(YEAR(date), '-', LPAD(MONTH(date), 2, '0')) AS month,
                YEAR(date) AS year,
                words_count
            FROM
                `tabUser Words History`
            WHERE
                user = %s
            ORDER By
                Day DESC
        """, tamkin_user.get("name"), as_dict=True)

        # Calculate daily, weekly, monthly, and yearly averages
        daily_avg = (sum(entry["words_count"] for entry in data) / len(data)) if len(data) != 0 else 0
        weekly_avg = (sum(entry["words_count"] for entry in data) / len(set(entry["week"] for entry in data))) if len(set(entry["week"] for entry in data)) != 0 else 0
        monthly_avg = (sum(entry["words_count"] for entry in data) / len(set(entry["month"] for entry in data))) if len(set(entry["month"] for entry in data)) != 0 else 0
        yearly_avg = (sum(entry["words_count"] for entry in data) / len(set(entry["year"] for entry in data))) if len(set(entry["year"] for entry in data)) != 0 else 0

        daily = []
        weekly = []
        monthly = []
        yearly = []
        total_used_words = 0
        for entry in data:
            words_count = entry["words_count"]
            total_used_words += words_count

            day = entry["day"]
            # date_obj = datetime.strptime(day, "%Y-%m-%d")
            date_obj = day
            formatted_day = date_obj.strftime("%a - %d %b - %Y")
            # formatted_day = format_datetime(formatted_day, format_string="dd-MM-yyyy HH:mm:ss")

            start_of_week = date_obj - timedelta(days=date_obj.weekday())
            end_of_week = start_of_week + timedelta(days=6)
            formatted_week = start_of_week.strftime('%d %b - %Y')
            # formatted_week = f"From {date_obj.strftime('%d')} - {date_obj.replace(day=date_obj.day + 6).strftime('%d %b - %Y')}"

            formatted_month = date_obj.strftime("%b - %Y")

            # day
            found = False
            for item in daily:
                if item["name"] == day:
                    item["words_count"] += words_count
                    found = True
                    break
            
            if not found:
                daily.append({"name": day, "title":formatted_day, "words_count": words_count})
            # week
            week = entry["week"]
            found = False
            for item in weekly:
                if item["name"] == week:
                    item["words_count"] += words_count
                    found = True
                    break
            
            if not found:
                weekly.append({"name": week, "title":formatted_week, "words_count": words_count})
            # month
            month = entry["month"]
            found = False
            for item in monthly:
                if item["name"] == month:
                    item["words_count"] += words_count
                    found = True
                    break
            
            if not found:
                monthly.append({"name": month, "title":formatted_month, "words_count": words_count})
            # year
            year = entry["year"]
            found = False
            for item in yearly:
                if item["name"] == year:
                    item["words_count"] += words_count
                    found = True
                    break
            
            if not found:
                yearly.append({"name": year, "title":year, "words_count": words_count})

        package_name = tamkin_user.get('package')
        package_words_count = frappe.get_value('Packages', package_name, 'words_count')
        remaining_words_count = int(package_words_count) - int(total_used_words)
        result = {
            "package_words_count": int(package_words_count),
            "total_used_words": int(total_used_words),
            "remaining_words_count": remaining_words_count,
            "used_words_percent": (round(int(total_used_words) / int(package_words_count) * 100, 2)) if package_words_count != 0 else 0,
            "remaining_words_percent": (round(remaining_words_count / int(package_words_count) * 100, 2)) if package_words_count != 0 else 0,
            "daily": daily,
            "weekly": weekly,
            "monthly": monthly,
            "yearly": yearly,
            "daily_avg": daily_avg,
            "weekly_avg": weekly_avg,
            "monthly_avg": monthly_avg,
            "yearly_avg": yearly_avg
        }

        return result
    except Exception as e:
        return {"error": f"An error occurred: {str(e)}"}
    