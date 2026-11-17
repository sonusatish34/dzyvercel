
$('#inputPhoneNumber').on("keypress", function (e) {
    if (e.keyCode == 13) {
        var enteredPhoneNumber = $('#inputPhoneNumber').val();
        var role_types = $('#role_types').val();
        if ((enteredPhoneNumber.length == 10) && (role_types != "")) {
            do_login();
        } else {
            $('#invalid_phone').show();
            return false;
        }
        return false; // prevent the button click from happening
    }
});

$('#inputotp').on("keypress", function (e) {
    if (e.keyCode == 13) {
        var enteredOTP = $('#inputotp').val();
        if (enteredOTP.length == 4) {
            do_validate_otp();
        } else {
            $('#otp_sent').hide();
            $('#invalid_otp').show();
            return false;
        }
        return false; // prevent the button click from happening
    }
});

function enableSubmitButton(enableButton) {
    var phoneNumber = $('#inputPhoneNumber').val();
    var role_type = $('#role_types').val();
    $('#invalid_phone').hide();
    if (enableButton == 'send') {
        if ((phoneNumber.length == 10) && (role_type != "") && (phoneNumber != "")) {
            $('#btn_top').prop('disabled', false);
        } else {
            $('#btn_top').prop('disabled', true);
        }
    }
    if (enableButton == 'validate') {
        var inputotp = $('#inputotp').val();
        if ((inputotp.length == 4) && (inputotp != "")) {
            $('#btn_validate_otp').prop('disabled', false);
        } else {
            $('#btn_validate_otp').prop('disabled', true);
        }
    }
}

function do_login() {

    $('#otp_button').html("Processing..")
    $('#invalid_phone').hide();
    var enteredPhoneNumber = $('#inputPhoneNumber').val();
    var role_types = $('#role_types').val();
    role_types
    USER_PHONE_NUMBER = enteredPhoneNumber;
    if ((enteredPhoneNumber != "") && (role_types != "")) {

        $.ajax({
            headers: {
                'Accept': "application/json",
                'Access-Control-Allow-Origin': '*'
            },
            async: true,
            cache: false,
            type: "POST",
            dataType: 'json',
            crossDomain: true,
            contentType: 'application/json',
            url: APP_URL + '/admin/login',
            data: JSON.stringify({ 'mobile_number': $.trim(enteredPhoneNumber), 'role_id': parseInt(role_types) }),
            success: function (response) {
                console.log(response);
                if (response.status == "success") {
                    console.log("if");
                    $('#enteredPhoneNumberForOTP').html(enteredPhoneNumber);
                    $('#send_otp').hide();
                    $('#validate_otp').show();
                } else {
                    console.log("else");
                    $('#invalid_phone').show();
                    return false;
                }
            },
            error: function (e) {
                console.log(e);
                console.log("error");
                $('#invalid_phone').show();
                return false;
            }
        });
    } else {
        $('#invalid_phone').show();
        $('#enteredPhoneNumber').focus();
        return false;
    }
}

function do_validate_otp() {
    var enteredOTP = $('#inputotp').val();
    var role_id = $('#role_types').val();

    if ((USER_PHONE_NUMBER != "") && (enteredOTP != "")) {
        $.ajax({
            headers: {
                Accept: "application/json"
            },
            type: "POST",
            dataType: 'json',
            crossDomain: true,
            contentType: 'application/json',
            url: APP_URL + '/admin/otp-validate',
            data: JSON.stringify({ 'otp': $.trim(enteredOTP), 'mobile_number': $.trim(USER_PHONE_NUMBER), 'role_id': parseInt(role_id) }),
            success: function (response) {
                if (response.status == "success") {
                    console.log(response.app_user_data);
                    $('#otp_sent').hide();
                    $('#valid_otp').show();

                    window.localStorage.setItem('tboo_user_phone', $.trim(USER_PHONE_NUMBER));
                    window.localStorage.setItem('tboo_' + $.trim(USER_PHONE_NUMBER) + '_roleid', $.trim(role_id));
                    window.localStorage.setItem('tboo_' + $.trim(USER_PHONE_NUMBER) + '_role', response.role_name);
                    window.localStorage.setItem('tboo_' + $.trim(USER_PHONE_NUMBER) + '_token', response.jwt_token);
                    window.localStorage.setItem('tboo_' + $.trim(USER_PHONE_NUMBER) + '_expiry', response.expiry);
                    window.localStorage.setItem('tboo_' + $.trim(USER_PHONE_NUMBER) + '_details', JSON.stringify(response.app_user_data));

                    //localStorage.getItem("memberRole").toUpperCase() //read from local storage

                    setTimeout(function () {
                        redirectToPage('dashboard');
                    }, 500);

                } else {
                    $('#otp_sent').hide();
                    $('#invalid_otp').show();
                    return false;
                }
            },
            error: function (e) {
                $('#otp_sent').hide();
                $('#invalid_otp').show();
                return false;
            }
        });
    } else {
        $('#invalid_otp').show();
        $('#inputotp').focus();
        return false;
    }
}