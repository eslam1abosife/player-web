# Load the uploaded CSS file to process its contents
file_path = 'D:/xampp/htdocs/myapps/tamkin_player/hatem/player-web/src/player_files/bootstrap.css'
output_path = 'D:/xampp/htdocs/myapps/tamkin_player/hatem/player-web/src/player_files/bootstrap-scoped.css'

# Function to add a specific prefix to all CSS selectors
def scope_css(file_path, prefix, output_path):
    with open(file_path, 'r', encoding='utf-8') as file:
        css_content = file.read()

    # Splitting the CSS content into blocks based on '}' for processing, except for the last empty split
    css_blocks = css_content.split('}')
    scoped_blocks = []
    
    for block in css_blocks[:-1]:  # Ignore the last empty split
        # Split each block into selector(s) and styles at the first occurrence of '{'
        parts = block.split('{', 1)
        if len(parts) == 2:
            selectors, styles = parts
            if not selectors.strip().startswith('@'):
                # Handling regular CSS rules by prefixing each selector
                scoped_selectors = ', '.join(f'{prefix} {selector.strip()}' for selector in selectors.split(','))
                scoped_block = f'{scoped_selectors}'  + '{' + styles #+ '}'  # Add both opening and closing braces
                # scoped_blocks.append(scoped_block)
            else:
                # Handling at-rules: append the block as it was, but correctly add the closing '}'
                # This avoids altering the structure of at-rules like @media or @keyframes
                scoped_block = f'{block}' #+ '}'  # Correctly add back the closing brace
            scoped_blocks.append(scoped_block)
        else:
            # For blocks that do not form valid rules (e.g., comments, whitespace), append without modification
            scoped_blocks.append(block)

    # Rejoin the processed blocks, correctly handling the closing braces
    scoped_css = '}'.join(scoped_blocks) + '}'  # Add back the final closing brace for the last rule

    # Writing the modified CSS to a new file
    with open(output_path, 'w', encoding='utf-8') as output_file:
        output_file.write(scoped_css)
        
    return output_path


# Add #tamkinPlayerApp before each style selector
scoped_css_path = scope_css(file_path, '#tamkinPlayerApp', output_path)
