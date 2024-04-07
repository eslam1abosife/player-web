$(function () {  
    window.accessibility_actions_opened = false;
    $('#tamkinPlayerApp .tp-accessibility').hover(
        function () {
            if (!window.accessibility_actions_opened) {
                $('#tamkinPlayerApp .tp-accessibility-text').addClass('active');
            }
        }, function () {
            $('#tamkinPlayerApp .tp-accessibility-text').removeClass('active');
        }
    );

    $('.tp-accessibility-sidebar-open').on('click', openAccessibility)
    $('.tp-accessibility-sidebar-close').on('click', closeAccessibility)

    $('#tamkinPlayerApp .tp-accessibility').on('click', function () {
        if (window.accessibility_actions_opened) {
            console.log('close accessibility actions');
            $('#tamkinPlayerApp .tp-accessibility-actions').removeClass('active');
            $('#tamkinPlayerApp .tp-accessibility img').attr('src', './images/accessibility.svg');
            window.accessibility_actions_opened = false;
        } else {
            console.log('open accessibility actions');
            $('#tamkinPlayerApp .tp-accessibility-actions').addClass('active');
            $('#tamkinPlayerApp .tp-accessibility-text').removeClass('active');
            $('#tamkinPlayerApp .tp-accessibility img').attr('src', './images/access-close.svg');
            window.accessibility_actions_opened = true;
        }
    });
    $('#tamkinPlayerApp #linkInput, #tamkinPlayerApp #liveInput').on('input', function () {
        if ($(this).val() != '') {
            $(this).next('button').attr('disabled', false);
        }else{
            $(this).next('button').attr('disabled', true);
        }
    });

    $('#tamkinPlayerApp #sidebody').on('click', closeAccessibility);

    function openAccessibility() {
        console.log('open accessibility');
        $('#tamkinPlayerApp #tp-accessibility-sidebar').toggleClass('active');
        $('body').toggleClass('stop');
        $('#tamkinPlayerApp #sidebody').toggleClass('active');
    }
    function closeAccessibility() {
        $('#tamkinPlayerApp #tp-accessibility-sidebar').removeClass('active');
        $('body').removeClass('stop');
        $('#tamkinPlayerApp #sidebody').removeClass('active');
    }

    // dropzone
    $(document).ready(function () {
        var $dropZone = $('#tamkinPlayerApp #mediaUpload');
        var $fileInput = $('#tamkinPlayerApp #mediaUploadInput');
        var $uploadError = $('#tamkinPlayerApp #upload-error');
        var $progressContainer = $('#tamkinPlayerApp #upload-progress-container');
        var $progressBar = $('#tamkinPlayerApp #upload-progress');
        $dropZone.on('dragover', function (e) {
            e.preventDefault();
            e.stopPropagation();
            $(this).addClass('dragover');
        });

        $dropZone.on('dragleave', function (e) {
            e.preventDefault();
            e.stopPropagation();
            $(this).removeClass('dragover');
        });

        $dropZone.on('drop', function (e) {
            e.preventDefault();
            e.stopPropagation();
            $(this).removeClass('dragover');

            // Get the files that were dropped
            var files = e.originalEvent.dataTransfer.files;
            processFiles(files);
        });

        $dropZone.on('click', function () {
            $fileInput[0].click();
        });

        $fileInput.on('change', function () {
            var files = this.files;
            processFiles(files);
        });

        function processFiles(files) {
            var validFiles = Array.from(files).filter(file => validateFile(file));
            // Assuming simulateFileUpload and other functions are defined elsewhere...
            validFiles.forEach(function(file, index) {
                console.log('Uploading file:', file.name);
                uploadStarted()
                fileUpload(file, index);
            });

            // if (validFiles.length) {
            //     resetUpload();
            // }
        }
        function validateFile(file) {
            var maxFileSize = 2 * 1024 * 1024; // 2MB in bytes
            var isValidType = /\.(mp3|mp4)$/i.test(file.name);
            // var isValidType = file.type.startsWith('audio/') || file.type.startsWith('video/');
            var isValidSize = file.size <= maxFileSize;
            // Inform the user if some files were rejected
            if(!isValidType) {
                $uploadError.text('Only audio and video files are accepted.').show();
                return false
            }
            if(!isValidSize) {
                $uploadError.text('Maximum file size is 2MB.').show();
                return false
            }
            console.log('file is valid');
            return isValidType && isValidSize;
        }
        function uploadStarted() {
            console.log('upload started');
            $('#tamkinPlayerApp #upload .btn-translate-upload').attr('disabled', 'disabled');
            $('#uploadContainer').hide()
            $('#filePreview').show()
        }
        function uploadFinished() {
            console.log('upload finished');
            $('#tamkinPlayerApp #upload .btn-translate-upload').removeAttr('disabled');
            $('#tamkinPlayerApp #filePreview').removeClass('py-3').addClass('py-1');
            $('#tamkinPlayerApp #filePreview .btn-close').css('top', '2rem')
            $('#tamkinPlayerApp .img-upload-success').show()
            $progressContainer.hide();
            $progressBar.width('0%');
            $uploadError.text('').hide()
        }
        $('#tamkinPlayerApp #filePreview button.btn-close').on('click', resetUpload);
        function resetUpload() {
            console.log('reset upload');
            $fileInput.val('');
            $('#tamkinPlayerApp #filePreview').removeClass('py-1').addClass('py-3');
            $('#tamkinPlayerApp #filePreview .btn-close').css('top', '1rem')

            $('#tamkinPlayerApp #uploadContainer').show()
            $('#tamkinPlayerApp .img-upload-success').hide()
            $('#tamkinPlayerApp #filePreview').hide()
        }
        function fileUpload(file, index) {
            console.log('fileUpload', file.name);
            var fileSize = file.size;
            $('#tamkinPlayerApp #filePreview #fileName').text(file.name);
            $('#tamkinPlayerApp #filePreview #fileSize').text((fileSize / (1024 * 1024)).toFixed(2) + ' MB');
            var progress = 0;
            var uploadInterval = setInterval(function() {
                // Simulate upload progress
                progress += fileSize / 100; // Simplified simulation
                var percentComplete = Math.min(100, (progress / fileSize) * 100);
        
                // Update the progress bar
                $progressContainer.show();
                $progressContainer.find('span').text(parseInt(percentComplete) + '%');
                $progressBar.width(percentComplete + '%');
        
                if(percentComplete >= 100) {
                    clearInterval(uploadInterval);
                    console.log('Upload complete:', file.name);
                    // Reset progress bar for the next file or hide it
                    if (index === ($fileInput.get(0).files.length - 1)) {
                        console.log('All files uploaded');
                        setTimeout(function() {
                            uploadFinished()
                        }, 2000); // Reset/hide progress bar after 2 seconds
                    }
                }
            }, 50); // Adjust interval for demonstration
        }


        var btntranslateASL = $('#tamkinPlayerApp .translation-modal .btn-translate-asl')
        var btncloseASL = $('#tamkinPlayerApp .translation-modal .btn-close-asl')
        var videoPreview = $('#tamkinPlayerApp .translationPlayerContainer .video-preview')
        var characterPreview = $('#tamkinPlayerApp .translationPlayerContainer .character-preview')
        btntranslateASL.on('click', openASL);
        btncloseASL.on('click', closeASL);
        function openASL(e) {
            let $btn = $(e.target)
            console.log($btn);
            let isAudio = $btn.hasClass('asl-audio')
            let isVideo = $btn.hasClass('asl-video')
            btntranslateASL.hide();
            if (isAudio) {
                $btn.closest('.modal-body').css('height', '550px');
                $btn.closest('.character-preview-container').addClass('pb-0')
                $('#tamkinPlayerApp #audioTranslationModal .variable-height').css('height', '65%');
                $('#tamkinPlayerApp #audioTranslationModal .variable-height-text').css('height', '35%');
            } else if (isVideo) {
                videoPreview.css('width', '65%');
                characterPreview.css('width', '35%');
            }
            characterPreview.show();
        }
        function closeASL(e) {
            let $btn = $(e.target)
            console.log($btn);
            let isAudio = $btn.hasClass('asl-audio')
            let isVideo = $btn.hasClass('asl-video')
            if (isAudio) {
                $btn.closest('.modal-body').css('height', '415px');
                $btn.closest('.character-preview-container').removeClass('pb-0')
                $('#tamkinPlayerApp #audioTranslationModal .variable-height').css('height', '40%');
                $('#tamkinPlayerApp #audioTranslationModal .variable-height-text').css('height', '60%');
            } else if (isVideo) {
                videoPreview.css('width', '100%');
            }
            btntranslateASL.show();
            characterPreview.hide();
            
        }
        $('#tamkinPlayerApp #translateModal .btn-translate').on('click', () => openTranslationModal(false));
        function openTranslationModal(isAudio = false) {
            let $modal = $('#tamkinPlayerApp #translationModal');
            if (isAudio)
                $modal = $('#tamkinPlayerApp #audioTranslationModal')
    
            // hide the modal and show the translation modal
            $('#tamkinPlayerApp #translateModal').find('[data-bs-dismiss="modal"]').trigger('click');
            let translationModal = new bootstrap.Modal($modal[0],{});
            translationModal.show();

            setTimeout(() => {
                $('#tamkinPlayerApp .translationLoaderContainer').hide()
                if (isAudio){
                    playTranslation(isAudio)
                }else{
                    $('#tamkinPlayerApp #translationModal #translationPreviewContainer').show()
                    $('#tamkinPlayerApp #translationModal #translationPreviewContainer').on('click', function () {
                        playTranslation(isAudio)
                    })
                }
            }, 2000);
        }
        function playTranslation(isAudio = false) {   
            $('#tamkinPlayerApp .translationLoaderContainer').hide()
            if (!isAudio)
                $('#tamkinPlayerApp #translationModal #translationPreviewContainer').hide()
            $('#tamkinPlayerApp .translation-modal .translationPlayerContainer').show()
            $('#tamkinPlayerApp .translation-modal .btn-translate-asl').show()
        };
    });
});