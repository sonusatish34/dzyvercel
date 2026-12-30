
var idleTimeout = 600000; // 10 minutes (in milliseconds) 600000
var idleTimer;

// Reset the idle timer on any user activity
$(document).on('mousemove keydown scroll', function () {
    // clearTimeout(idleTimer);
    // idleTimer = setTimeout(logout, idleTimeout);
});

function checkInternetConnection() {
    var status = navigator.onLine;
    if (status) {
        console.log('Internet Available !!');
    } else {
        console.log('No internet Available !!');
    }
    setTimeout(function () {
        checkInternetConnection();
    }, 1000);
}

//calling above function
//checkInternetConnection();


function logout() {
    swal({
        title: 'Logout Alert',
        text: 'You are being logged-out - Due to Inactive from last 10Min',
        type: 'error',
        showConfirmButton: true,
        allowOutsideClick: false
    }).then(function () {
        //alert("The confirm button was clicked");
        do_logout();
    }).catch(function (reason) {
        alert("The alert was dismissed by the user: " + reason);
    });
}

$(document).ready(function () {
    setTimeout(function () {
        //createLeftmenu();
    }, 1500);
    //getApplicationCount();
    checkUserValidation();
    //idleTimer = setTimeout(logout, idleTimeout);
});


function redirectToPage(pagename) {
    document.location.href = pagename + '.html';
}

function checkUserValidation() {
    // if (USER_PHONE_NUMBER == '') {
    //     redirectToPage('index');
    // }

    if (USER_PHONE_NUMBER != "") {
        console.log(localStorage.getItem('tboo_' + USER_PHONE_NUMBER + "_token"));
        console.log(localStorage.getItem('tboo_' + USER_PHONE_NUMBER + "_expiry"));


    }
}

function do_logout() {
    var userPhone = $.trim(window.localStorage.getItem("tboo_user_phone"));
    var userAuthorization = window.localStorage.getItem('tboo_' + userPhone + "_token");
    var userDetails = window.localStorage.getItem('tboo_' + userPhone + "_details");
    var parseDetails = JSON.parse(userDetails);
    var app_user_id = parseDetails['id'];
    var queryParam = '?app_user_id=' + app_user_id + '&is_user_online=no'
    $.ajax({
        headers: {
            Accept: "application/json",
            Authorization: userAuthorization
        },
        type: "PUT",
        dataType: 'json',
        crossDomain: true,
        contentType: 'application/json',
        url: APP_URL + '/admin/update-user' + queryParam,
        //data: JSON.stringify({ data: { 'is_user_online': 'no' } }),
        success: function (response) {
            console.log(response);
            if (response.status == "success") {
                localStorage.clear();
                sessionStorage.clear();
                redirectToPage('index');
            } else {
                // localStorage.clear();
                // sessionStorage.clear();
                // redirectToPage('index');
            }
        },
        error: function (e) {
            console.log(e);
            localStorage.clear();
            sessionStorage.clear();
            redirectToPage('index');
            return false;
        }
    })

}

function change_date_format(specific_date) {
    var split_date = specific_date.split(/[- :]/);
    var final_date = new Date(Date.UTC(split_date[0], split_date[1] - 1, split_date[2], split_date[3], split_date[4], split_date[5]));
    return final_date;
}

function menuCollapseOut() {
    //alert("asdfasdfda");
    $('#add_new_view').attr('class', 'has-submenu active');
    $('#ul_add_new_view').attr('class', 'list-unstyled sub-menu collapse in')
    $('#access_pages').attr('class', 'active');
}

function splitDateTime(selectedDateTime) {
    var booked_date = change_date_format(selectedDateTime.replace("T", " ")).toUTCString().replace(" GMT", "");
    var final_booked_date = (booked_date.substring(0, booked_date.length - 9) + ' ' + booked_date.substring(booked_date.length - 9));
    return final_booked_date.slice(5);
}

function showCompanyLogo() {
    $('#company_logo').html('<a href="dashboard.html"><img src="assets/img/longdrivecars_logo.png" alt="LDCars Logo"style=" height: 21px; width: 170px;" /> </a >');
}

function getBookingsForToast() {
    toastr.options = {
        "closeButton": true,
        "debug": false,
        "newestOnTop": false,
        "progressBar": false,
        "positionClass": "toast-bottom-right",
        "preventDuplicates": false,
        "onclick": null,
        "showDuration": "300",
        "hideDuration": "1000",
        "timeOut": "5000",
        "extendedTimeOut": "1000",
        "showEasing": "swing",
        "hideEasing": "linear",
        "showMethod": "fadeIn",
        "hideMethod": "fadeOut"
    };
    var userPhone = $.trim(window.localStorage.getItem("tboo_user_phone"));
    var userAuthorization = window.localStorage.getItem('tboo_' + userPhone + "_token");
    var userDetails = window.localStorage.getItem('tboo_' + userPhone + "_details");
    var parseDetails = JSON.parse(userDetails);

    $.ajax({
        headers: {
            Accept: "application/json",
            Authorization: userAuthorization
        },
        type: "GET",
        dataType: 'json',
        crossDomain: true,
        contentType: 'application/json',
        url: APP_URL + '/admin/latest-bookings',
        data: {},
        success: function (response) {
            if (response.status == "success") {
                console.log(response.results);
                if (response.results.length > 0) {
                    var recentBookings = '';
                    $.each(response.results, function (key, value) {
                        recentBookings += "New Booking BK-" + value.booking_id + " is Confirmed.<br />";
                    });
                    toastr.info(recentBookings, "Recent Bookings");
                } else {
                    toastr.info("No Recent Bookings in last 5 Minutes.", "Recent Bookings");
                }
            } else {
                console.log("else");
                //redirectToPage('index');
                return false;
            }
        },
        error: function (e) {
            console.log(e);
            //redirectToPage('index');
            return false;
        }
    });


}

function autoLogoutAfter24Hours() {
    var userPhone = $.trim(window.localStorage.getItem("tboo_user_phone"));
    var userExpiry = window.localStorage.getItem('tboo_' + userPhone + "_expiry");
    var currentTime = "'" + new Date().getTime() + "'";
    var validCurrentTime = currentTime.substring(1, currentTime.length - 4);
    var total_difference_hours = calculateHours(userExpiry, validCurrentTime);
    console.log(validCurrentTime + "===" + userExpiry);
    console.log(total_difference_hours + ' logged hours');
    if (total_difference_hours >= 0) {
        do_logout();
    }
}

function calculateHours(timestamp1, timestamp2) {
    // Convert the timestamps to milliseconds
    var ms1 = timestamp1 * 1000;
    var ms2 = timestamp2 * 1000;

    // Calculate the difference between the two timestamps in milliseconds
    var diff = ms2 - ms1;

    // Convert the difference to hours
    var hours = diff / (1000 * 60 * 60);

    // Return the difference in hours
    return hours;
}

function buildLeftMenu() {

    autoLogoutAfter24Hours();

    var userPhone = $.trim(window.localStorage.getItem("tboo_user_phone"));
    var user_current_role = window.localStorage.getItem('tboo_' + userPhone + "_role");

    var left_menu = '<ul class="metismenu list-unstyled" id="side-menu">';
    var userPhone = $.trim(window.localStorage.getItem("tboo_user_phone"));
    var userAuthorization = window.localStorage.getItem('tboo_' + userPhone + "_token");
    var userDetails = window.localStorage.getItem('tboo_' + userPhone + "_details");
    var parseDetails = JSON.parse(userDetails);

    $.ajax({
        headers: {
            Accept: "application/json",
            Authorization: userAuthorization
        },
        type: "GET",
        dataType: 'json',
        crossDomain: true,
        contentType: 'application/json',
        url: APP_URL + '/admin/menu-info',
        data: {},
        success: function (response) {
            if (response.status == "success") {
                console.log(response.results);
                $.each(response.results, function (key, value) {
                    console.log(value.sub_menu.length);
                    if (value.sub_menu.length == 0) {
                        left_menu += '<li>\
                            <a href="'+ value.menu_url + '" class="waves-effect">\
                                <i class="'+ value.menu_icon_name + '"></i>\
                                <span>'+ value.menu_name + '</span>\
                            </a>\
                        </li>';
                    } else {
                        left_menu += '<li>\
                                <a href="javascript: void(0);" class="has-arrow waves-effect" aria-expanded="false">\
                                    <i class="'+ value.menu_icon_name + '"></i>\
                                    <span>'+ value.menu_name + '</span>\
                                </a>';
                        left_menu += '<ul class="sub-menu" aria-expanded="false">';
                        $.each(value.sub_menu, function (key1, value1) {
                            left_menu += '<li><a href="' + value1.menu_url + '">' + value1.menu_name + '</a></li>';
                        });
                        left_menu += '</ul>\
                        </li>';
                    }
                });
                left_menu += '<li>\
                        <a style="cursor: pointer;" onClick="do_logout();" class="waves-effect">\
                            <i class="ion ion-md-log-out"></i>\
                            <span>Logout </span>\
                        </a>\
                    </li>';
                left_menu += "</ul>";
                $('#sidebar-menu').html(left_menu);
            } else {
                console.log("else");
                left_menu += "</ul>";
                $('#sidebar-menu').html(left_menu);
            }
        },
        error: function (e) {
            console.log(e);
            left_menu += "</ul>";
            $('#sidebar-menu').html(left_menu);
        }
    });
}

function createLeftmenu() {
    var left_menu = '<ul class="metismenu list-unstyled" id="side-menu">\
                        <li id="dashboard">\
                            <a href="dashboard.html" class="waves-effect">\
                                <i class="icon-Frame-3"></i>\
                                <span>Dashboard</span>\
                            </a>\
                        </li>\
                        <li>\
                            <a href="javascript: void(0);" class="has-arrow waves-effect">\
                                <i class="icon-Frame-4"></i>\
                                <span>Farmhouse</span>\
                            </a>\
                            <ul class="sub-menu" aria-expanded="false">\
                                <li id="login-upload"><a href="login-upload.html">Login But Not Uploaded</a></li>\
                                <li id="pending-approvals"><a href="pending-approvals.html">Farmhouse Approvals</a></li>\
                                <li id="farmhouse_status"><a href="farmhouse_status.html">All Farmhouses</a></li>\
                                <li id="online_farmhouses"><a href="online_farmhouses.html">Online Farmhouses</a></li>\
                                <li id="offline_farmhouses"><a href="offline_farmhouses.html">Offline Farmhouses</a></li>\
                                <li id="blocked_more_than_day"><a href="blocked_more_than_day.html">Blocked Morethan a Day</a></li>\
                                <li id="farmhouses_bookings"><a href="farmhouses_bookings.html">FarmHouse Bookings</a></li>\
                                <li id="not_vacated_properties"><a href="not_vacated_properties.html">Not Vacated Properties</a></li>\
                                <li id="unpaid_bookings"><a href="unpaid_bookings.html">Un-paid Bookings</a></li>\
                                <!-- <li><a href="employee_logins.html">Employee Logins </a></li> -->\
                                <li id="pending_documents"><a href="pending_documents.html">Documents Pending </a></li>\
                            </ul>\
                        </li>\
                         <li>\
                            <a href="javascript: void(0);" class="has-arrow waves-effect">\
                                <i class="icon-Frame-4"></i>\
                                <span>Villas</span>\
                            </a>\
                            <ul class="sub-menu" aria-expanded="false">\
                                <li id="villas_by_status"><a href="villas_by_status.html">Villas By Status</a></li>\
                                <li id="pending-villa-approvals"><a href="pending-villa-approvals.html">Villas Approvals</a></li>\
                            </ul>\
                        </li>\
                         <li>\
                            <a href="javascript: void(0);" class="has-arrow waves-effect">\
                                <i class="icon-Frame-4"></i>\
                                <span>Home stays</span>\
                            </a>\
                            <ul class="sub-menu" aria-expanded="false">\
                                <li id="homestays_by_status"><a href="villas_by_status.html">Home stays By Status</a></li>\
                                <li id="pending-homestays-approvals"><a href="pending-villa-approvals.html">Home stays Approvals</a></li>\
                            </ul>\
                        </li>\
                        <li>\
                            <a href="javascript: void(0);" class="has-arrow waves-effect">\
                                <i class="icon-Frame-4"></i>\
                                <span>Resorts</span>\
                            </a>\
                            <ul class="sub-menu" aria-expanded="false">\
                                <li id="resorts_by_status"><a href="resorts_by_status.html">Resorts By Status</a></li>\
                                <li id="pending-resorts-approvals"><a href="pending-resorts-approvals.html">Resorts Approval</a></li>\
                            </ul>\
                        </li>\
                        <li>\
                            <a href="javascript: void(0);" class="has-arrow waves-effect">\
                                <i class="icon-Frame-4"></i>\
                                <span>Cottages</span>\
                            </a>\
                            <ul class="sub-menu" aria-expanded="false">\
                                <li id="cottages_by_status"><a href="cottages_by_status.html">Cottages By Status</a></li>\
                                <li id="pending-cottages-approvals"><a href="pending-cottages-approvals.html">Resorts Approval</a></li>\
                            </ul>\
                        </li>\
                        <li>\
                            <a href="javascript: void(0);" class="has-arrow waves-effect">\
                                <i class="icon-Frame-4"></i>\
                                <span>Owner Passbooks</span>\
                            </a>\
                            <ul class="sub-menu" aria-expanded="false">\
                                <li id="pending_passbooks"><a href="pending_passbooks.html" style="color: #ffffff !important;">Pending Passbooks</a></li>\
                                <!-- <li id="approved_passbooks"><a href="approved_passbooks.html" style="color: #ffffff !important;">Approved Passbooks</a></li> -->\
                            </ul>\
                        </li>\
                        <li>\
                            <a href="javascript: void(0);" class="has-arrow waves-effect">\
                                <i class="icon-Frame-4"></i>\
                                <span>Influencers</span>\
                            </a>\
                            <ul class="sub-menu" aria-expanded="false">\
                                <li id="add-influencer"><a href="add-influencer.html" style="color: #ffffff !important;">Add Influencer</a></li>\
                                <li id="influencer_analytics"><a href="influencer_analytics.html" style="color: #ffffff !important;">Influencer Analytics</a></li>\
                            </ul>\
                        </li>\
                        <li>\
                            <a href="javascript: void(0);" class="has-arrow waves-effect">\
                                <i class="icon-Frame-4"></i>\
                                <span>Add New</span>\
                            </a>\
                            <ul class="sub-menu" aria-expanded="false">\
                                <li id="add_customer_points"><a href="add_customer_points.html" style="color: #ffffff !important;">Add Customer Points</a></li>\
                            </ul>\
                        </li>\
                        <li>\
                            <a onClick="javascript: do_logout();" style="cursor: pointer;" class=" waves-effect">\
                                <i class="ion ion-md-log-out"></i>\
                                <span>Logout </span>\
                            </a>\
                        </li>\
                    </ul>';
    $('#sidebar-menu').html(left_menu);
    $('#side-menu').metisMenu();
}

function capitalizeTheFirstLetterOfEachWord(words) {
    // var separateWord = words.toLowerCase().split(' ');
    // for (var i = 0; i < separateWord.length; i++) {
    //     separateWord[i] = separateWord[i].charAt(0).toUpperCase() + separateWord[i].substring(1);
    // }
    // return separateWord.join(' ');

    var words = words.split(" ");
    for (let i = 0; i < words.length; i++) {
        words[i] = words[i][0].toUpperCase() + words[i].substr(1);
    }
    return words.join(" ");
}

function capitalizeTheFirstLetterSOfEachWordWithSeperatorUnderScore(str) {
    // let frags = str.split('_');
    // frags = str.split('-');
    let frags = str.split(/[\s_-]+/);
    for (let i = 0; i < frags.length; i++) {
        frags[i] = frags[i].charAt(0).toUpperCase() + frags[i].slice(1);
    }
    return frags.join(' ');
}

function getTbooRoles() {

    var role_options = '<option value=""> - Select Role - </option>';
    $.ajax({
        headers: {
            Accept: "application/json"
        },
        type: "GET",
        dataType: 'json',
        crossDomain: true,
        contentType: 'application/json',
        url: APP_URL + '/admin/roles',
        success: function (response) {
            window.localStorage.setItem('tboo_user_roles', JSON.stringify(response.results));
            $.each(response.results, function (key, value) {
                if ((value.role_name != 'Customer') && (value.role_name != 'Owner')) {
                    role_options += '<option value="' + value.role_id + '">' + value.role_name + '</option>';
                }
            });
            $('#role_types').html(role_options);
        },
        error: function (e) {
            console.log(e);
            //redirectToPage('index');
            return false;
        }
    });
}

var getUrlParameter = function getUrlParameter(sParam) {
    var sPageURL = window.location.search.substring(1),
        sURLVariables = sPageURL.split('&'),
        sParameterName,
        i;

    for (i = 0; i < sURLVariables.length; i++) {
        sParameterName = sURLVariables[i].split('=');

        if (sParameterName[0] === sParam) {
            return sParameterName[1] === undefined ? true : decodeURIComponent(sParameterName[1]);
        }
    }
    return false;
};

function getApplicationCount() {
    var userPhone = $.trim(window.localStorage.getItem("tboo_user_phone"));
    var userAuthorization = window.localStorage.getItem('tboo_' + userPhone + "_token");
    var userDetails = window.localStorage.getItem('tboo_' + userPhone + "_details");
    var parseDetails = JSON.parse(userDetails);

    $.ajax({
        headers: {
            Accept: "application/json",
            Authorization: userAuthorization
        },
        type: "GET",
        dataType: 'json',
        crossDomain: true,
        contentType: 'application/json',
        url: APP_URL + '/admin/dashboard',
        data: {},
        success: function (response) {
            console.log(response.results);

            if (response.status == "success") {
                $('.total_farmhouses').html((response.results.farmhouse_details.hasOwnProperty('total_farmhouses') ? response.results.farmhouse_details.total_farmhouses : 0));
                $('.canceled_farmhouse_bookings').html((response.results.farmhouse_details.hasOwnProperty('canceled_farmhouse_bookings') ? response.results.farmhouse_details.canceled_farmhouse_bookings : 0));
                $('.inhouse_farmhouse_bookings').html((response.results.farmhouse_details.hasOwnProperty('inhouse_farmhouse_bookings') ? response.results.farmhouse_details.inhouse_farmhouse_bookings : 0));
                $('.offline_farmhouses').html((response.results.farmhouse_details.hasOwnProperty('offline_farmhouses') ? response.results.farmhouse_details.offline_farmhouses : 0));
                $('.online_farmhouses').html((response.results.farmhouse_details.hasOwnProperty('online_farmhouses') ? response.results.farmhouse_details.online_farmhouses : 0));
                $('.total_farmhouse_bookings').html((response.results.farmhouse_details.hasOwnProperty('total_farmhouse_bookings') ? response.results.farmhouse_details.total_farmhouse_bookings : 0));
                $('.upcoming_farmhouse_bookings').html((response.results.farmhouse_details.hasOwnProperty('upcoming_farmhouse_bookings') ? response.results.farmhouse_details.upcoming_farmhouse_bookings : 0));


                $('.total_hotels').html((response.results.hotel_details.hasOwnProperty('total_hotels') ? response.results.hotel_details.total_hotels : 0));
                $('.canceled_hotel_bookings').html((response.results.hotel_details.hasOwnProperty('canceled_hotel_bookings') ? response.results.hotel_details.canceled_hotel_bookings : 0));
                $('.inhouse_hotel_bookings').html((response.results.hotel_details.hasOwnProperty('inhouse_hotel_bookings') ? response.results.hotel_details.inhouse_hotel_bookings : 0));
                $('.offline_hotels').html((response.results.hotel_details.hasOwnProperty('offline_hotels') ? response.results.hotel_details.offline_hotels : 0));
                $('.online_hotels').html((response.results.hotel_details.hasOwnProperty('online_hotels') ? response.results.hotel_details.online_hotels : 0));
                $('.total_hotel_bookings').html((response.results.hotel_details.hasOwnProperty('total_hotel_bookings') ? response.results.hotel_details.total_hotel_bookings : 0));
                $('.upcoming_hotel_bookings').html((response.results.hotel_details.hasOwnProperty('upcoming_hotel_bookings') ? response.results.hotel_details.upcoming_hotel_bookings : 0));


                $('.total_resorts').html((response.results.resort_details.hasOwnProperty('total_resorts') ? response.results.resort_details.total_resorts : 0));
                $('.canceled_resort_bookings').html((response.results.resort_details.hasOwnProperty('canceled_resort_bookings') ? response.results.resort_details.canceled_resort_bookings : 0));
                $('.inhouse_resort_bookings').html((response.results.resort_details.hasOwnProperty('inhouse_resort_bookings') ? response.results.resort_details.inhouse_resort_bookings : 0));
                $('.offline_resorts').html((response.results.resort_details.hasOwnProperty('offline_resorts') ? response.results.resort_details.offline_resorts : 0));
                $('.online_resorts').html((response.results.resort_details.hasOwnProperty('online_resorts') ? response.results.resort_details.online_resorts : 0));
                $('.total_resort_bookings').html((response.results.resort_details.hasOwnProperty('total_resort_bookings') ? response.results.resort_details.total_resort_bookings : 0));
                $('.upcoming_resort_bookings').html((response.results.resort_details.hasOwnProperty('upcoming_resort_bookings') ? response.results.resort_details.upcoming_resort_bookings : 0));

                $('.total_villas').html((response.results.villa_details.hasOwnProperty('total_villas') ? response.results.villa_details.total_villas : 0));
                $('.canceled_villa_bookings').html((response.results.villa_details.hasOwnProperty('canceled_villa_bookings') ? response.results.villa_details.canceled_villa_bookings : 0));
                $('.inhouse_villa_bookings').html((response.results.villa_details.hasOwnProperty('inhouse_villa_bookings') ? response.results.villa_details.inhouse_villa_bookings : 0));
                $('.offline_villas').html((response.results.villa_details.hasOwnProperty('offline_villas') ? response.results.villa_details.offline_villas : 0));
                $('.online_villas').html((response.results.villa_details.hasOwnProperty('online_villas') ? response.results.villa_details.online_villas : 0));
                $('.total_villa_bookings').html((response.results.villa_details.hasOwnProperty('total_villa_bookings') ? response.results.villa_details.total_villa_bookings : 0));
                $('.upcoming_villa_bookings').html((response.results.villa_details.hasOwnProperty('upcoming_villa_bookings') ? response.results.villa_details.upcoming_villa_bookings : 0));

                $('.total_homestays').html((response.results.homestay_details.hasOwnProperty('total_homestays') ? response.results.homestay_details.total_homestays : 0));
                $('.canceled_homestay_bookings').html((response.results.homestay_details.hasOwnProperty('canceled_homestay_bookings') ? response.results.homestay_details.canceled_homestay_bookings : 0));
                $('.inhouse_homestay_bookings').html((response.results.homestay_details.hasOwnProperty('inhouse_homestay_bookings') ? response.results.homestay_details.inhouse_homestay_bookings : 0));
                $('.offline_homestays').html((response.results.homestay_details.hasOwnProperty('offline_homestays') ? response.results.homestay_details.offline_homestays : 0));
                $('.online_homestays').html((response.results.homestay_details.hasOwnProperty('online_homestays') ? response.results.homestay_details.online_homestays : 0));
                $('.total_homestay_bookings').html((response.results.homestay_details.hasOwnProperty('total_homestay_bookings') ? response.results.homestay_details.total_homestay_bookings : 0));
                $('.upcoming_homestay_bookings').html((response.results.homestay_details.hasOwnProperty('upcoming_homestay_bookings') ? response.results.homestay_details.upcoming_homestay_bookings : 0));


            } else {
                console.log("else");
                redirectToPage('index');
                return false;
            }
        },
        error: function (e) {
            console.log(e);
            //redirectToPage('index');
            return false;
        }
    });
}
function convert24HourTo12Hour(oldFormatTime) {
    var oldFormatTimeArray = oldFormatTime.split(":");

    var HH = parseInt(oldFormatTimeArray[0]);
    var min = oldFormatTimeArray[1];

    var AMPM = HH >= 12 ? "PM" : "AM";
    var hours;
    if (HH == 0) {
        hours = HH + 12;
    } else if (HH > 12) {
        hours = HH - 12;
    } else {
        hours = HH;
    }
    var newFormatTime = hours + ":" + min + " " + AMPM;
    return newFormatTime;
}

function getAllRegions() {
    var userPhone = $.trim(window.localStorage.getItem("tboo_user_phone"));
    var userAuthorization = window.localStorage.getItem('tboo_' + userPhone + "_token");
    var role_options = '<option value=""> - Select Role - </option>';
    $.ajax({
        headers: {
            Accept: "application/json",
            Authorization: userAuthorization
        },
        type: "GET",
        dataType: 'json',
        crossDomain: true,
        contentType: 'application/json',
        url: APP_URL + '/admin/regions',
        success: function (response) {
            console.log(response);
            // window.localStorage.setItem('tboo_user_roles', JSON.stringify(response.results));
            // $.each(response.results, function (key, value) {
            //     if ((value.role_name != 'Customer') && (value.role_name != 'Owner')) {
            //         role_options += '<option value="' + value.role_id + '">' + value.role_name + '</option>';
            //     }
            // });
            // $('#role_types').html(role_options);
        },
        error: function (e) {
            console.log(e);
            //redirectToPage('index');
            return false;
        }
    });
}