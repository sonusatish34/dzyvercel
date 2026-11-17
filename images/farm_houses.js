
var filenameWithoutExtension = '';
var defaultCityInRegion = 'Hyderabad';

$(document).ready(function () {
    checkUserValidation();

    var regex = /[.,\s]/g;
    var url = window.location.pathname;
    var filename = url.substring(url.lastIndexOf('/') + 1);
    var final_filename = (filename.split("_").pop());
    var extension = final_filename.split('.').pop();
    filenameWithoutExtension = filename.slice(0, -extension.length).replace(regex, '');

    //alert(filenameWithoutExtension);
    var userPhone = $.trim(window.localStorage.getItem("tboo_user_phone"));
    console.log(userPhone);
    var loginUserRole = window.localStorage.getItem('tboo_' + userPhone + "_role");
    console.log(loginUserRole);

    if (filenameWithoutExtension == 'login-upload') {
        getAllLoginButNotUploaded();
    } else if (filenameWithoutExtension == 'pending-approvals') {
        if (loginUserRole == 'Approval Team') {
            assignPendingFarmHouses();
        } else {
            getAllPendingFarmHouses();
        }
    } else if (filenameWithoutExtension == 'farmhouse_status') {
        //getAllRegions();
        //getAllRegionAreas();
        setTimeout(function () {
            getPropertiesByStatus(defaultCityInRegion);
        }, 200);
    } else if (filenameWithoutExtension == 'farmhouses_bookings') {
        //getAllRegions();
        // getAllRegionAreas();
        setTimeout(function () {
            getBookingsByStatus(defaultCityInRegion);
        }, 200)
    } else if (filenameWithoutExtension == 'online_farmhouses') {
        //alert("asdfas");
        //getAllRegions();
        //getAllRegionAreas();
        setTimeout(function () {
            getBookingsOnlineOfflineProperties(defaultCityInRegion, 'online');
        }, 200);
    } else if (filenameWithoutExtension == 'offline_farmhouses') {
        //getAllRegions();
        //getAllRegionAreas();
        setTimeout(function () {
            getBookingsOnlineOfflineProperties(defaultCityInRegion, 'offline');
        }, 200);
    } else if (filenameWithoutExtension == 'employee_logins') {
        getAllCities();
        getEmployeeActiveRoles();
    } else if (filenameWithoutExtension == 'pending_documents') {
        console.log(loginUserRole);
        if (loginUserRole == 'Admin') {
            $('#show_to_admin').show();
            $('#show_to_approval_team').hide();
        }
        if (loginUserRole == 'Approval Team') {
            $('#show_to_admin').hide();
            $('#show_to_approval_team').show();
            assignPendingDocumentsToApprovalTeam();
        }
    } else if (filenameWithoutExtension == 'property_details') {
        var property_id = getUrlParameter('property_id');
        console.log(property_id);
        getAllPropertyDetailsById(property_id);
    } else if (filenameWithoutExtension == 'not_vacated_properties') {
        //getAllRegions();
        // getAllRegionAreas();
        setTimeout(function () {
            getNotVacatedProperties();
        }, 200)
    } else if (filenameWithoutExtension == 'booking_details') {
        var searchParams = new URLSearchParams(window.location.search);
        var booking_id = searchParams.get('booking_id');
        getBookingDetailsByBookingId(booking_id);
    } else if (filenameWithoutExtension == 'add-influencer') {
        $('#datatable_info').hide();
        $('#datatable_length').hide();
        viewAllInfluencers();
    }


    /* Influencer Screen Start and End Dates Initlization */
    $('#influencer_start_date').daterangepicker({
        "singleDatePicker": true,
        "timePicker": false,
        "timePicker24Hour": false,
        "minDate": new Date(),
        "locale": {
            'format': 'Y-MM-DD'
        }
    }, function (start, end, label) {
        console.log('New date range selected: ' + start.format('YYYY-MM-DD') + ' to ' + end.format('YYYY-MM-DD') + ' (predefined range: ' + label + ')');
    });

    $('#influencer_end_date').daterangepicker({
        "singleDatePicker": true,
        "timePicker": false,
        "timePicker24Hour": false,
        "minDate": new Date(),
        "locale": {
            'format': 'Y-MM-DD'
        }
    }, function (start, end, label) {
        console.log('New date range selected: ' + start.format('YYYY-MM-DD') + ' to ' + end.format('YYYY-MM-DD') + ' (predefined range: ' + label + ')');
    });
    /* Influencer Screen Start and End Dates Initlization */
});

/* Login But Not Uploaded */
function getAllLoginButNotUploaded() {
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
        url: APP_URL + '/admin/login-not-uploaded',
        data: {},
        success: function (response) {
            console.log(response);
            $('#login_not_uploaded').html(response.results.length);
            if (response.status == "success") {
                console.log(response.results);
                if (response.results.length > 0) {
                    var loginNotUploadedHTML = '';
                    $.each(response.results, function (key, value) {
                        var itembrlr = (key == 0) ? 'brlr' : '';
                        loginNotUploadedHTML += '<div class="accordion-item mr20 ' + itembrlr + ' ">\
                        <h2 class="accordion-header brlr" id="login_upload_row_'+ key + '">\
                            <button class="accordion-button collapsed btf-16 ' + itembrlr + '" type="button" data-bs-toggle="collapse" data-bs-target="#collapseOne_' + key + '" aria-expanded="false" aria-controls="collapseOne_' + key + '">\
                                <div class="row">\
                                    <div class="col-lg-12"><b>Owner Number:</b> '+ value.user_phone + '\
                                        <!-- <i class="ion ion-md-copy icp"></i>-->\
                                    </div>\
                                    <br>\
                                    <div class="col-lg-12">Only Login </div>\
                                </div>\
                            </button>\
                        </h2>\
                        <div id="collapseOne_'+ key + '" class="accordion-collapse collapse" aria-labelledby="pending_approvals_accordian_' + key + '" data-bs-parent="#login_not_uploaded_rows">\
                            <div class="accordion-body text-muted btf-16">\
                                <b>Not Uploaded</b>\
                            </div>\
                        </div>\
                    </div>';
                    });
                    $('#login_not_uploaded_rows').html(loginNotUploadedHTML);
                } else {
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


/* Employee Screens */

function getAllCities() {
    var userPhone = $.trim(window.localStorage.getItem("tboo_user_phone"));
    var userAuthorization = window.localStorage.getItem('tboo_' + userPhone + "_token");
    var userDetails = window.localStorage.getItem('tboo_' + userPhone + "_details");
    var parseDetails = JSON.parse(userDetails);
    var appUserId = parseDetails['id'];
    var userRoleId = window.localStorage.getItem('tboo_' + userPhone + "_roleid");
    var userRoleName = window.localStorage.getItem('tboo_' + userPhone + "_role");

    approval_user_id = (userRoleName == 'Admin') ? 0 : appUserId;

    $.ajax({
        headers: {
            Accept: "application/json",
            Authorization: userAuthorization
        },
        type: "GET",
        dataType: 'json',
        crossDomain: true,
        contentType: 'application/json',
        url: APP_URL + '/admin/property-cities',
        data: {},
        success: function (response) {

            if (response.status == "success") {
                console.log(response.cities);
                console.log(response.cities.length);

                if (response.cities.length > 0) {
                    var citiesHTML = '';
                    $.each(response.cities, function (key, value) {
                        //citiesHTML += '<option value="' + value + '">' + value + '</option>';
                        citiesHTML += '<li><a style="cursor:pointer;" onChange="getCityAreaEmployees(this.value)">' + value + '</a></li>';
                    });
                    $('#selected_cities').html(citiesHTML);
                    getCityAreaEmployees()
                } else {
                    $('#selected_cities').hide();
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
function getEmployeeActiveRoles() {
    var role_options = '';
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
            $.each(response.results, function (key, value) {
                if ((value.role_name != 'Customer') && (value.role_name != 'Owner')) {
                    role_options += '<li class="nav-item mrr20" role="presentation">\
                                        <a class="nav-link padtb10" data-bs-toggle="tab" href="#home1" role="tab" aria-selected="false" tabindex="-1" >\
                                            <span class="d-sm-block tb-view">' + value.role_name + '</span>\
                                        </a >\
                                    </li > ';
                    //role_options += '<option value="' + value.role_id + '">' + value.role_name + '</option>';
                }
            });
            $('#employee_roles').html(role_options);
        },
        error: function (e) {
            console.log(e);
            //redirectToPage('index');
            return false;
        }
    });
}
/* End of Employee Screens */

/* Pending Approvals */
function getAllPendingFarmHouses() {
    var userPhone = $.trim(window.localStorage.getItem("tboo_user_phone"));
    var userAuthorization = window.localStorage.getItem('tboo_' + userPhone + "_token");
    var userDetails = window.localStorage.getItem('tboo_' + userPhone + "_details");
    var parseDetails = JSON.parse(userDetails);
    var appUserId = parseDetails['id'];
    var userRoleId = window.localStorage.getItem('tboo_' + userPhone + "_roleid");
    var userRoleName = window.localStorage.getItem('tboo_' + userPhone + "_role");

    approval_user_id = (userRoleName == 'Admin') ? 0 : appUserId;

    $.ajax({
        headers: {
            Accept: "application/json",
            Authorization: userAuthorization
        },
        type: "GET",
        dataType: 'json',
        crossDomain: true,
        contentType: 'application/json',
        url: APP_URL + '/admin/pending-approvals?status=in_progress&program_id=1&approval_user_id=' + approval_user_id,
        data: {},
        success: function (response) {

            if (response.status == "success") {
                if (response.results.length > 0) {
                    var pendingApprovalsHTML = '';
                    $.each(response.results, function (key, value) {
                        var itembrlr = (key == 0) ? 'brlr' : '';
                        //var review_date = splitDateTime(value.review_date_time).slice(0, -3);
                        pendingApprovalsHTML += '<div class="accordion-item mr20" id="full_accordian_' + value.property_id + '">\
                        <h2 class="accordion-header" id="pending_approvals_accordian_'+ key + '" onClick="getPropertyDetailsByIdForApproval(' + value.property_id + ', ' + key + ')">\
                          <button class="accordion-button collapsed btf-15 bt-1" type="button" data-bs-toggle="collapse" data-bs-target="#pending_appovals_div_'+ key + '" aria-expanded="false" aria-controls="pending_appovals_div_' + key + '">\
                            <div class="row">\
                              <div class="col-lg-12"> '+ capitalizeTheFirstLetterSOfEachWordWithSeperatorUnderScore(value.property_name) + '(' + value.property_id + ')</div>\
                            </div>\
                          </button>\
                        </h2>\
                        <div id="pending_appovals_div_'+ key + '" class="accordion-collapse collapse" aria-labelledby="pending_approvals_accordian_' + key + '" data-bs-parent="#pending_appovals_div_' + key + '">\
                        </div>\
                      </div>';
                    });
                    $('#pending_approvals_for_admin').show();
                    $('#pending_approvals_for_admin').html(pendingApprovalsHTML);
                } else {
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

function getPropertyDetailsByIdForApproval(propertyId, divIdKey) {
    var userPhone = $.trim(window.localStorage.getItem("tboo_user_phone"));
    var userAuthorization = window.localStorage.getItem('tboo_' + userPhone + "_token");
    var userDetails = window.localStorage.getItem('tboo_' + userPhone + "_details");
    var parseDetails = JSON.parse(userDetails);
    var propertyDetailsHTML = '';

    $.ajax({
        headers: {
            Accept: "application/json",
            Authorization: userAuthorization
        },
        type: "GET",
        dataType: 'json',
        crossDomain: true,
        contentType: 'application/json',
        url: APP_URL + '/admin/property-details?property_id=' + propertyId,
        data: {},
        success: function (response) {
            console.log(response);
            $('#pending_appovals_div_' + divIdKey).html('');
            if (response.status == "success") {
                var propertyImagesHTML = '';
                var property_sq_yrds = ((response.results.property_data.property_square_yards !== null) && (response.results.property_data.property_square_yards !== undefined) && (response.results.property_data.property_square_yards !== 'undefined')) ? response.results.property_data.property_square_yards : '<span style="color: red !important;">N/A</span>';

                //var property_assigned_to_review = ((response.results.assigned_to !== null) && (response.results.assigned_to !== undefined) && (response.results.assigned_to !== 'undefined')) ? response.results.assigned_to : '<span style="color: red !important;">Not assigned to approval team</span>';

                var property_managed_by = response.results.property_managed_by;
                var property_assigned_to_review = (property_managed_by > 0) ? response.results.approval_team_user_phone : '<span style="color: red !important;">Not assigned to approval team</span>';


                var property_location = ((response.results.property_data.geo_location !== null) && (response.results.property_data.geo_location !== undefined) && (response.results.property_data.geo_location !== 'undefined')) ? response.results.property_data.geo_location : '<span style="color: red !important;">No location provided</span>';

                var property_prices = ((response.results.property_data.property_price !== null) && (response.results.property_data.property_price !== undefined) && (response.results.property_data.property_price !== 'undefined')) ? response.results.property_data.property_price : '<span style="color: red !important;">0</span>';

                var profile_photo_url = ((response.results.property_data.profile_photo_url !== '') && (response.results.property_data.profile_photo_url !== null) && (response.results.property_data.profile_photo_url !== undefined) && (response.results.property_data.profile_photo_url !== 'undefined')) ? response.results.property_data.profile_photo_url : 'images/users/user-5.jpg';

                propertyDetailsHTML += '<div class="accordion-body text-muted btf-16">\
                        <div class="row">\
                        <div class="col-lg-3">\
                            <div class="pending-i">\
                            <div id="pending_approals_carousel_controls_'+ divIdKey + '" class="carousel" data-bs-ride="carousel">\
                                <div class="carousel-inner" role="listbox" style="padding:0px;" id="property_images_'+ divIdKey + '">\
                                </div >\
                                <a class="carousel-control-prev" href="#pending_approals_carousel_controls_'+ divIdKey + '" role="button" data-bs-slide="prev">\
                                    <span class="carousel-control-prev-icon" aria-hidden="true"></span>\
                                    <span class="sr-only">Previous</span>\
                                </a>\
                                <a class="carousel-control-next" href="#pending_approals_carousel_controls_'+ divIdKey + '" role="button" data-bs-slide="next">\
                                    <span class="carousel-control-next-icon" aria-hidden="true"></span>\
                                    <span class="sr-only">Next</span>\
                                </a>\
                            </div >\
                            </div >\
                        </div >\
                    <div class="col-lg-3">\
                        <div class="row">\
                            <div class="col-lg-9 col-sm-9 col-10">\
                                <h6 class="img-heading">Amenities</h6>\
                            </div>\
                            <!-- <div class="col-lg-3 col-sm-3 col-2">\
                                <h6 class="img-heading"><a href="" data-bs-toggle="modal" data-bs-target=".bs-example-modal-center3">Edit</a></h6>\
                            </div>-->\
                        </div>\
                        <div class="row" style="height: 120px; overflow-x: hidden; overflow-y: auto; text-align: justify;">\
                            <div class="col-lg-12 col-sm-12 col-xs-12">\
                                <div class="house-details">\
                                    <div class="row">\
                                        <div class="col-lg-6 col-sm-6 col-6">\
                                            <ul class="house-list" id="amenities_list_'+ divIdKey + '">\
                                            </ul>\
                                        </div>\
                                        <div class="col-lg-6 col-sm-6 col-6">\
                                            <ul class="house-list" id="games_list_'+ divIdKey + '">\
                                            </ul>\
                                        </div>\
                                    </div>\
                                </div>\
                            </div>\
                        </div>\
                        <div class="row">\
                            <div class="col-lg-9 col-sm-9 col-10">\
                                <h6 class="img-heading">Add-Ons</h6>\
                            </div>\
                        </div>\
                        <div class="row" style="height: 250px; overflow-x: hidden; overflow-y: auto; text-align: justify;">\
                            <div class="col-lg-12 col-sm-12 col-xs-12">\
                                <div class="house-details">\
                                    <div class="row">\
                                        <div class="col-lg-12 col-sm-12 col-12">\
                                            <table class="house-list" id="addons_list_'+ divIdKey + '">\
                                            <tr><td style="font-size: 12px;">Kitchen: </td><td><input type="text" class="form-control" maxlength="5" value="0" id="addon_Kitchen_'+divIdKey+'"/></td><td>&nbsp;&nbsp;<img src="images/save_icon.png" style="height: 20px; width: 20px; cursor:pointer;" onClick="updatePropertyAddons(\'addon_Kitchen\', '+divIdKey+', '+propertyId+')"/></td></tr>\
                                            <tr><td style="font-size: 12px;">BBQ: </td><td><input type="text" class="form-control"  maxlength="5" value="0" id="addon_BBQ_'+divIdKey+'" /></td><td>&nbsp;&nbsp;<img src="images/save_icon.png" style="height: 20px; width: 20px; cursor:pointer;" onClick="updatePropertyAddons(\'addon_BBQ\', '+divIdKey+', '+propertyId+')" /></td></tr>\
                                            <tr><td style="font-size: 12px;">Born Fire: </td><td><input type="text" class="form-control"  maxlength="5" value="0" id="addon_Bornfire_'+divIdKey+'" /></td><td>&nbsp;&nbsp;<img src="images/save_icon.png" style="height: 20px; width: 20px; cursor:pointer;" onClick="updatePropertyAddons(\'addon_Bornfire\', '+divIdKey+', '+propertyId+')" /></td></tr>\
                                            <tr><td style="font-size: 12px;">Kayaking: </td><td><input type="text" class="form-control"  maxlength="5" value="0" id="addon_Kayaking_'+divIdKey+'" /></td><td>&nbsp;&nbsp;<img src="images/save_icon.png" style="height: 20px; width: 20px; cursor:pointer;" onClick="updatePropertyAddons(\'addon_Kayaking\', '+divIdKey+', '+propertyId+')" /></td></tr>\
                                            <tr><td style="font-size: 12px;">Bi-Cycle: </td><td><input type="text" class="form-control"  maxlength="5" value="0" id="addon_Bicycle_'+divIdKey+'" /></td><td>&nbsp;&nbsp;<img src="images/save_icon.png" style="height: 20px; width: 20px; cursor:pointer;" onClick="updatePropertyAddons(\'addon_Bicycle\', '+divIdKey+', '+propertyId+')" /></td></tr>\
                                            <tr><td style="font-size: 12px;">Extra Person: </td><td><input type="text" class="form-control"  maxlength="5" value="0" id="addon_extra_person_'+divIdKey+'" /></td><td>&nbsp;&nbsp;<img src="images/save_icon.png" style="height: 20px; width: 20px; cursor:pointer;" onClick="updatePropertyAddons(\'addon_extra_person\', '+divIdKey+', '+propertyId+')" /></td></tr>\
                                            </table>\
                                        </div>\
                                    </div>\
                                </div>\
                            </div>\
                        </div>\
                        <div class="row">\
                            <div class="col-lg-12 col-sm-12 col-xs-12">\
                                <div class="house-details">\
                                    <a href="" data-bs-toggle="modal" data-bs-target=".bs-example-modal-sm">\
                                        <div class="row mr7">\
                                            <div class="col-lg-11 col-sm-11 col-11 padd6">\
                                                <span class="image-title"> View Proofs</span>\
                                            </div>\
                                            <div class="col-lg-1 col-sm-1 col-1  padd6">\
                                                <span class="ion ion-ios-arrow-forward rt"></span>\
                                            </div>\
                                        </div>\
                                    </a>\
                                </div>\
                            </div>\
                        </div>\
                        <div class="row">\
                            <div class="col-lg-12 col-sm-12 col-xs-12">\
                                <div class="house-details">\
                                    <div class="row mr7">\
                                        <div class="col-lg-12 col-sm-11 col-11 padd6">\
                                            <span class="image-title"> Farmhouse Sq. Yards: '+ property_sq_yrds + '</span>\
                                        </div>\
                                    </div>\
                                </div>\
                            </div>\
                        </div>\
                    </div>\
                    <div class="col-lg-3">\
                        <div class="row">\
                            <div class="col-lg-12 col-sm-12 col-12">\
                                <h6 class="img-heading">Farmhouse Location</h6>\
                            </div>\
                        </div>\
                        <div class="row">\
                            <div class="col-lg-12 col-sm-12 col-xs-12">\
                                <div class="house-details">\
                                    <p class="house-address">'+ property_location + ' \
                                    </p>\
                                </div>\
                            </div>\
                        </div>\
                    </div>\
                    <div class="col-lg-3">\
                        <div class="row">\
                            <div class="col-lg-12 col-sm-12 col-12">\
                                <h6 class="img-heading">Owner Profile</h6>\
                            </div>\
                        </div>\
                        <div class="row">\
                            <div class="col-lg-12 col-sm-12 col-xs-12">\
                                <div class="house-details pb-10">\
                                    <p class="image-title mr5">Partner Number : '+ response.results.property_data.owner_number + '</p>\
                                    <p class="image-title mr5">Alternative Number : '+ response.results.property_data.property_alternate_number + '</p>\
                                    <p class="image-title mr5">Watchman Number : '+ response.results.property_data.property_watch_man_number + '</p>\
                                </div >\
                            </div >\
                        </div >\
                    </div >\
                <div class="col-lg-3">\
                    <div class="row">\
                        <div class="col-lg-12 col-sm-12 col-12">\
                            <h6 class="img-heading">Approved By</h6>\
                        </div>\
                    </div>\
                    <div class="row">\
                        <div class="col-lg-12 col-sm-12 col-xs-12">\
                            <div class="house-details">\
                                <div class="row">\
                                    <div class="col-lg-10 col-sm-10 col-10">\
                                        <div class="row " style="padding:7px 2px;">\
                                            <!-- <div class="col-lg-2 col-sm-2 col-2">\
                                                <img src="images/users/user-5.jpg" alt="" class="avatar-md-2 rounded-circle">\
                                            </div>-->\
                                            <div class="col-lg-12 col-sm-12 col-12">\
                                                <div class="image-title before-view"><strong>'+ property_assigned_to_review + '</strong></div>\
                                                <!-- <div class="image-title">987654321\
                                                    <i class="ion ion-md-copy icp"></i>\
                                                </div>-->\
                                            </div>\
                                        </div>\
                                    </div>\
                                    <!-- <div class="col-lg-2 col-sm-2 col-2">\
                                        <div class="row">\
                                            <div class="col-lg-12 col-md-12 col-12">\
                                                <span class="image-title mrp mr5">Online</span>\
                                            </div>\
                                        </div>\
                                    </div>-->\
                                </div>\
                            </div>\
                        </div>\
                    </div>\
                </div>\
                <div class="col-lg-4">\
                    <div class="row">\
                        <div class="col-lg-12 col-sm-12 col-12">\
                            <h6 class="img-heading">Customer Prices</h6>\
                        </div>\
                    </div>\
                    <div class="row">\
                        <div class="col-lg-6 col-sm-6 col-xs-12 mrb">\
                            <div class="house-details pad11">\
                                <input type="text" id="weekday_prices_'+ propertyId + '" value="0" style="width: 50%; border: 1px solid #ccc; border-radius: 4px; resize: vertical;" />\
                                <span class="owner-details" style="font-size: 14px;">/Mon-Fri</span>\
                            </div>\
                        </div>\
                        <div class="col-lg-6 col-sm-6 col-xs-12 mrb">\
                            <div class="house-details pad11">\
                                <input type="text" id="weekend_prices_'+ propertyId + '" value="0" style="width: 50%; border: 1px solid #ccc; border-radius: 4px; resize: vertical;" />\
                                <span class="owner-details" style="font-size: 14px;">/Sat-Sun</span>\
                            </div>\
                        </div>\
                    </div>\
                    <div class="row">\
                        <div class="col-lg-6 col-sm-6 col-xs-12 mrb">\
                            <div class="house-details pad11">\
                                <input type="text" id="customer_morning_prices_'+ propertyId + '" value="0" style="width: 50%; border: 1px solid #ccc; border-radius: 4px; resize: vertical;" />\
                                <span class="owner-details" style="font-size: 14px;">Morning</span>\
                            </div>\
                        </div>\
                        <div class="col-lg-6 col-sm-6 col-xs-12 mrb">\
                            <div class="house-details pad11">\
                                <input type="text" id="customer_night_prices_'+ propertyId + '" value="0" style="width: 50%; border: 1px solid #ccc; border-radius: 4px; resize: vertical;" />\
                                <span class="owner-details" style="font-size: 14px;">Night</span>\
                            </div>\
                        </div>\
                        <div class="col-lg-6 col-sm-6 col-xs-12 mrb">\
                            <div class="house-details pad11">\
                                <input type="text" id="customer_weekend_night_prices_'+ propertyId + '" value="0" style="width: 50%; border: 1px solid #ccc; border-radius: 4px; resize: vertical;" />\
                                <span class="owner-details" style="font-size: 14px;">Weekend</span>\
                            </div>\
                        </div>\
                        <span id="prices_empty_'+ propertyId + '" style="color: red; font-weight: bold; font-size: 12px; text-align:center; display:none;">Customer Prices Cant be Empty</span>\
                    </div>\
                </div>\
                <div class="col-lg-4">\
                    <div class="row">\
                        <div class="col-lg-12 col-sm-12 col-12">\
                            <h6 class="img-heading">Owner Prices</h6>\
                        </div>\
                    </div>\
                    <div class="row">\
                        <div class="col-lg-6 col-sm-6 col-xs-12 mrb">\
                            <div class="house-details pad11">\
                                <input type="text" id="owner_fullday_prices_'+ propertyId + '" value="0" style="width: 50%; border: 1px solid #ccc; border-radius: 4px; resize: vertical;" />\
                                <span class="owner-details" style="font-size: 14px;">/Mon-Fri</span>\
                            </div>\
                        </div>\
                        <div class="col-lg-6 col-sm-6 col-xs-12 mrb">\
                            <div class="house-details pad11">\
                                <input type="text" id="owner_weekend_prices_'+ propertyId + '" value="0" style="width: 50%; border: 1px solid #ccc; border-radius: 4px; resize: vertical;" />\
                                <span class="owner-details" style="font-size: 14px;">/Sat-Sun</span>\
                            </div>\
                        </div>\
                    </div>\
                    <div class="row">\
                        <div class="col-lg-6 col-sm-6 col-xs-12 mrb">\
                            <div class="house-details pad11">\
                                <input type="text" id="owner_morning_prices_'+ propertyId + '" value="0" style="width: 50%; border: 1px solid #ccc; border-radius: 4px; resize: vertical;" />\
                                <span class="owner-details" style="font-size: 14px;">Morning</span>\
                            </div>\
                        </div>\
                        <div class="col-lg-6 col-sm-6 col-xs-12 mrb">\
                            <div class="house-details pad11">\
                                <input type="text" id="owner_night_prices_'+ propertyId + '" value="0" style="width: 50%; border: 1px solid #ccc; border-radius: 4px; resize: vertical;" />\
                                <span class="owner-details" style="font-size: 14px;">Night</span>\
                            </div>\
                        </div>\
                        <div class="col-lg-6 col-sm-6 col-xs-12 mrb">\
                            <div class="house-details pad11">\
                                <input type="text" id="owner_weekend_night_prices_'+ propertyId + '" value="0" style="width: 50%; border: 1px solid #ccc; border-radius: 4px; resize: vertical;" />\
                                <span class="owner-details" style="font-size: 14px;">Weekend</span>\
                            </div>\
                        </div>\
                        <span id="owner_prices_empty_'+ propertyId + '" style="color: red; font-weight: bold; font-size: 12px; text-align:center; display:none;">Owner Prices Cant be Empty</span>\
                    </div>\
                </div>\
                <div class="col-lg-2" style="padding: 10px;"><!--  data-bs-toggle="modal" data-bs-target=".bs-example-modal-center" -->\
                    <button class="btn btn-link  d-grid" role="button" style="background-color:#fff;color:#333; width: 80%;" onClick="openPopupForNotes('+ propertyId + ', \'rejected\')">Reject</button>\
                </div>\
                <div class="col-lg-2" style="padding: 10px;"> <!--  // data-bs-toggle="modal" data-bs-target=".bs-example-modal-center1" -->\
                    <button class="btn btn-info d-grid bt-color" style="color:#fff; width: 80%;" role="button" onClick="changePropertyStatus('+ propertyId + ', \'approved\')">Approve</button>\
                </div>\
                        </div >\
                    </div > ';

                //owner proofs
                if (response.results.owner_profile.length > 0) {
                    var electricity_bill = ((response.results.owner_profile[0].electricity_bill_image !== null) && (response.results.owner_profile[0].electricity_bill_image !== undefined) && (response.results.owner_profile[0].electricity_bill_image !== 'undefined')) ? '<img src="' + response.results.owner_profile[0].electricity_bill_image + '" class="img-fluid">' : 'No Electricity Bill Uploaded';

                    var aadhar_back_image_url = ((response.results.owner_profile[0].aadhar_back_image_url !== null) && (response.results.owner_profile[0].aadhar_back_image_url !== undefined) && (response.results.owner_profile[0].aadhar_back_image_url !== 'undefined')) ? '<img src="' + response.results.owner_profile[0].aadhar_back_image_url + '" class="img-fluid">' : 'No Aadhar Image Uploaded';

                    propertyDetailsHTML += '<div class="modal fade bs-example-modal-sm" tabindex="-1" aria-labelledby="mySmallModalLabel" aria-hidden="true" style="display: none;">\
                        <div class="modal-dialog modal-sm">\
                        <div class="modal-content">\
                            <div class="modal-header">\
                            <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>\
                            </div>\
                            <div class="modal-body">\
                            <div class="container">\
                                <form action="">\
                                <div class="row">\
                                    <div class="col-lg-12 col-12">\
                                    <div class="proof-view-1">\
                                        <h4>Current Bill</h4>\
                                        '+ electricity_bill + '\
                                    </div>\
                                    </div>\
                                    <div class="col-lg-12 col-12" style="margin:20px 0px;">\
                                    <div class="proof-view-1">\
                                        <h4>Aadhaar Card</h4>\
                                        '+ aadhar_back_image_url + '\
                                    </div>\
                                    </div>\
                                    <!-- <div class="col-lg-10 col-12  justify-content-md-center mr-auto1">\
                                    <div class="proof-view-1">\
                                        <a class="btn btn-info d-grid bt-color" href="#" role="button">Save</a>\
                                    </div>\
                                    </div>-->\
                                </div>\
                                </form>\
                            </div>\
                            </div>\
                        </div>\
                        </div>\
                    </div>';
                }

                $('#pending_appovals_div_' + divIdKey).html(propertyDetailsHTML);



                setTimeout(function () {
                    /* For PROPERTY IMAGES */
                    if (response.results.property_images.length > 0) {
                        //propertyImagesHTML = buildPropertyImagesHTML(response.results.property_images);
                        buildPropertyImagesHTML(response.results.property_images, divIdKey)
                    } else {
                        $('#property_images_' + divIdKey).html('<span style="display: block; margin-left: auto; margin-right: auto; width: 60%; color: #ff0000; font-weight: bold;">No Images Uploaded</span>');
                    }

                    /* FOR AMENITIES */
                    if (response.results.amenities.length > 0) {
                        buildAmenitiesHTML(response.results.amenities, divIdKey);
                    }

                    /* FOR GAMES */
                    if (response.results.amenities.length > 0) {
                        buildGamesHTML(response.results.games, divIdKey);
                    }

                }, 500);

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

function updatePropertyAddons(attributeName, attributeValue, propertyId) {
    var finalConcatAttributeValue = attributeName+"_"+attributeValue;
    var finalAttributeValue = $('#'+finalConcatAttributeValue).val();


    var userPhone = $.trim(window.localStorage.getItem("tboo_user_phone"));
    var userAuthorization = window.localStorage.getItem('tboo_' + userPhone + "_token");
    var userRoleId = window.localStorage.getItem('tboo_' + userPhone + "_roleid");
    var userDetails = window.localStorage.getItem('tboo_' + userPhone + "_details");
    var parseDetails = JSON.parse(userDetails);
    var appUserId = parseDetails['id'];

    $.ajax({
        headers: {
            Accept: "application/json",
            Authorization: userAuthorization
        },
        type: "POST",
        dataType: 'json',
        crossDomain: true,
        contentType: 'application/json',
        url: APP_URL + '/admin/update-addons',
        data: JSON.stringify({ 'property_id': propertyId, 'attribute_name': attributeName, 'attribute_value': finalAttributeValue }),
        success: function (response) {
            console.log(response);
            if (response.status == "success") {
                swal({
                    title: "Addon Updated Successfully",
                    text: "",
                    timer: 2000,
                    type: "success",
                    showConfirmButton: false
                });
                return false;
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

function reuploadFile(attribute_id, update_key_id) {
    var userPhone = $.trim(window.localStorage.getItem("tboo_user_phone"));
    var userAuthorization = window.localStorage.getItem('tboo_' + userPhone + "_token");
    var userDetails = window.localStorage.getItem('tboo_' + userPhone + "_details");
    var parseDetails = JSON.parse(userDetails);

    $('#uploading_image_' + attribute_id).show();

    let file = document.querySelector('input[type=file]')['files'][0];
    $("#reupload_file_" + attribute_id).val('');

    let reader = new FileReader();

    reader.onload = function () {
        base64String = reader.result.replace("data:", "").replace(/^.+,/, "");
        imageBase64Stringsep = base64String;
        console.log(base64String);
        $.ajax({
            headers: {
                Accept: "application/json",
                Authorization: userAuthorization
            },
            type: "PUT",
            dataType: 'json',
            crossDomain: true,
            contentType: 'application/json',
            url: APP_URL + '/admin/update-attribute-image',
            data: JSON.stringify({ "attribute_id": attribute_id, "file_data": base64String }),
            success: function (response) {
                console.log(response.image_link);
                $('#file_input_button_' + attribute_id).html('');
                $('#replace_image_' + attribute_id).val(response.image_link);
                $('#uploading_image_' + attribute_id).hide();
                $('#attribute_image_' + attribute_id).attr('src', response.image_link);
                swal({
                    title: "Image Uploaded Successfully",
                    text: "",
                    timer: 2000,
                    type: "success",
                    showConfirmButton: false
                });
                return false;
            }
        });
    }
    reader.readAsDataURL(file);
}

function buildPropertyImagesHTML(property_images, divIdKey) {
    var propertyImagesHTML = '';
    var propertyImageName = '';
    $.each(property_images, function (key, value) {
        //console.log(value);
        showImage = (key == 0) ? 'active' : '';
        propertyImagesHTML += '<div class="carousel-item ' + showImage + '">\
            <img style="border-radius: 20px 20px 20px 20px; max-height: 50%; min-height: 50%;" id="attribute_image_'+ value.attribute_id + '" class="img-fluid" src="' + value.attribute_value + '" alt="First slide">\
            <div class="row" id="image_name_' + key + '">\
                <div class="col-lg-12 col-12">\
                    <span class="image-title" style="color: #000000;"> <b>'+ capitalizeTheFirstLetterSOfEachWordWithSeperatorUnderScore(value.attribute_name) + ' </b> </span>\
                     <br  />\
                     <button class="btn btn-info bt-color" id="reupload_button_'+ value.attribute_id + '" role="button" style="background-color:#556EE6;color:#fff; margin: 0 auto; display: inline;" onClick="showReuploadButton(\'' + value.attribute_id + '\', \'' + key + '\')">Reupload Image</button>\
                     <span id="file_input_button_'+ value.attribute_id + '"></span>\
                     <span id="uploading_image_'+ value.attribute_id + '" style="color: blue; font-weight: bold; font-size: 12px; display:none;"><img src="images/loading.gif" alt="LDCars Logo" /> Uploading Image</span>\
                     <!--<label for="reupload_file_'+ value.attribute_id + '" style="border: 1px solid #ccc; display: inline-block; padding: 3px 6px; cursor: pointer; font-size: 13px; color: red;"> Reupload Image </label >\
                     <input type="file" style="width: 100%; display:none;" class="reupload_file_'+ value.attribute_id + '" onChange="reuploadFile(' + value.attribute_id + ', ' + key + ')" id="reupload_file_' + value.attribute_id + '" accept="image/png, image/gif, image/jpeg" />-->\
                     <input type="hidden" id="original_image_'+ value.attribute_id + '" value="' + value.attribute_value + '" />\
                    <input type="hidden" id="replace_image_'+ value.attribute_id + '" />\
                </div >\
            </div >\
        </div > ';
    });
    $('#property_images_' + divIdKey).html(propertyImagesHTML);
}

function showReuploadButton(attribute_id, key) {
    $('#file_input_button_' + attribute_id).html('<input type="file" style="width: 100%;" class="reupload_file_' + attribute_id + '" onChange="reuploadFile(' + attribute_id + ', ' + key + ')" id="reupload_file_' + attribute_id + '" accept="image/png, image/gif, image/jpeg" />');
}

function buildAmenitiesHTML(amenities_data, divIdKey) {
    var amenitiesDataHTML = '';
    $.each(amenities_data, function (key, value) {
        //console.log(value.attribute_name + "==" + value.attribute_name.indexOf('no_'));
        if ((value.attribute_name.indexOf('no_') == -1) && (value.attribute_name.indexOf('bill') == -1) && (value.attribute_name.indexOf('build') == -1) && (value.attribute_name.indexOf('bed') == -1) && (value.attribute_name.indexOf('past') == -1) && (value.attribute_name.indexOf('sq_yards') == -1)) {
            amenitiesDataHTML += '<li>' + value.attribute_value + ' - ' + value.attribute_name + '</li>';
        }
    })
    $('#amenities_list_' + divIdKey).html(amenitiesDataHTML);
}

function buildGamesHTML(games_data, divIdKey) {
    var gamesDataHTML = '';
    $.each(games_data, function (key, value) {
        //console.log(value.attribute_name + "==" + value.attribute_name.indexOf('no_'));
        gamesDataHTML += '<li>' + value.attribute_value + ' - ' + value.attribute_name + '</li>';
    })
    $('#games_list_' + divIdKey).html(gamesDataHTML);
}

function assignPendingFarmHouses_retired() {
    var userPhone = $.trim(window.localStorage.getItem("tboo_user_phone"));
    var userAuthorization = window.localStorage.getItem('tboo_' + userPhone + "_token");
    var userRoleId = window.localStorage.getItem('tboo_' + userPhone + "_roleid");
    var userDetails = window.localStorage.getItem('tboo_' + userPhone + "_details");
    var parseDetails = JSON.parse(userDetails);
    var appUserId = parseDetails['id'];

    $.ajax({
        headers: {
            Accept: "application/json",
            Authorization: userAuthorization
        },
        type: "POST",
        dataType: 'json',
        crossDomain: true,
        contentType: 'application/json',
        url: APP_URL + '/admin/assign-property',
        data: JSON.stringify({ 'app_user_id': appUserId, 'role_id': parseInt(userRoleId) }),
        success: function (response) {
            console.log(response);
            if (response.status == "success") {
                var pendingApprovalsHTML = '';
                if (response.message == 'Property assigned successfully!!') {
                    pendingApprovalsHTML += '<div class="accordion-item mr20">\
                        <h2 class="accordion-header" id="pending_approvals_accordian_1" onClick="getPropertyDetailsByIdForApproval(' + response.property_details.property_data.property_id + ', 1)">\
                          <button class="accordion-button collapsed btf-15 bt-1" type="button" data-bs-toggle="collapse" data-bs-target="#pending_appovals_div_1" aria-expanded="true" aria-controls="pending_appovals_div_1">\
                            <div class="row">\
                              <div class="col-lg-12"> '+ capitalizeTheFirstLetterSOfEachWordWithSeperatorUnderScore(response.property_details.property_data.property_name) + '</div>\
                            </div>\
                          </button>\
                        </h2>\
                        <div id="pending_appovals_div_1" class="accordion-collapse collapse" aria-labelledby="pending_approvals_accordian_1" data-bs-parent="#pending_appovals_div_1">\
                        </div>\
                      </div>';
                } else {
                    console.log(response.message);
                }
                $('#pending_approvals_for_approval_team').show();
                $('#pending_approvals_for_approval_team').html(pendingApprovalsHTML);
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

function assignPendingFarmHouses() {
    var userPhone = $.trim(window.localStorage.getItem("tboo_user_phone"));
    var userAuthorization = window.localStorage.getItem('tboo_' + userPhone + "_token");
    var userRoleId = window.localStorage.getItem('tboo_' + userPhone + "_roleid");
    var userDetails = window.localStorage.getItem('tboo_' + userPhone + "_details");
    var parseDetails = JSON.parse(userDetails);
    var appUserId = parseDetails['id'];

    var userRoleName = window.localStorage.getItem('tboo_' + userPhone + "_role");

    approval_user_id = (userRoleName == 'Approval Team') ? appUserId : 0;

    $.ajax({
        headers: {
            Accept: "application/json",
            Authorization: userAuthorization
        },
        type: "GET",
        dataType: 'json',
        crossDomain: true,
        contentType: 'application/json',
        url: APP_URL + '/admin/pending-approvals?status=in_progress&program_id=1&approval_user_id=' + parseInt(approval_user_id),
        //data: JSON.stringify({ 'app_user_id': appUserId, 'role_id': parseInt(userRoleId) }),
        success: function (response) {
            console.log(response.results.length);
            if (response.status == "success") {
                var pendingApprovalsHTML = '';
                if (response.results.length > 0) {
                    $.each(response.results, function (key, value) {
                        pendingApprovalsHTML += '<div class="accordion-item mr20">\
                            <h2 class="accordion-header" id="pending_approvals_accordian_1" onClick="getPropertyDetailsByIdForApproval(' + value.property_id + ', ' + key + ')">\
                              <button class="accordion-button collapsed btf-15 bt-1" type="button" data-bs-toggle="collapse" data-bs-target="#pending_appovals_div_'+ key + '" aria-expanded="true" aria-controls="pending_appovals_div_1">\
                                <div class="row">\
                                  <div class="col-lg-12"> '+ capitalizeTheFirstLetterSOfEachWordWithSeperatorUnderScore(value.property_name) + '</div>\
                                </div>\
                              </button>\
                            </h2>\
                            <div id="pending_appovals_div_'+ key + '" class="accordion-collapse collapse" aria-labelledby="pending_approvals_accordian_' + key + '" data-bs-parent="#pending_appovals_div_' + key + '">\
                            </div>\
                          </div>';
                    });

                } else {
                    pendingApprovalsHTML = 'No Pending Approvals'
                    console.log(response.message);
                }

                $('#pending_approvals_for_approval_team').show();
                $('#pending_approvals_for_approval_team').html(pendingApprovalsHTML);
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



function changePropertyStatus(property_id, property_status) {
    console.log(property_status);
    var userPhone = $.trim(window.localStorage.getItem("tboo_user_phone"));
    var userAuthorization = window.localStorage.getItem('tboo_' + userPhone + "_token");
    var userRoleId = window.localStorage.getItem('tboo_' + userPhone + "_roleid");
    var userDetails = window.localStorage.getItem('tboo_' + userPhone + "_details");
    var parseDetails = JSON.parse(userDetails);
    var appUserId = parseDetails['id'];

    var weekday_prices = $('#weekday_prices_' + property_id).val();
    var weekend_prices = $('#weekend_prices_' + property_id).val();
    var customer_morning_prices = $('#customer_morning_prices_' + property_id).val();
    var customer_night_prices = $('#customer_night_prices_' + property_id).val();
    var customer_weekend_night_prices = $('#customer_weekend_night_prices_' + property_id).val();

    var owner_weekday_prices = $('#owner_fullday_prices_' + property_id).val();
    var owner_weekend_prices = $('#owner_weekend_prices_' + property_id).val();
    var owner_morning_prices = $('#owner_morning_prices_' + property_id).val();
    var owner_night_prices = $('#owner_night_prices_' + property_id).val();
    var owner_weekend_night_price = $('#owner_weekend_night_prices_' + property_id).val();

    var customer_prices_given = owner_prices_given = 0;

    if ((weekday_prices == '') || (weekday_prices == 0) || (weekend_prices == '') || (weekend_prices == 0) || (customer_morning_prices == '') || (customer_morning_prices == 0) || (customer_night_prices == '') || (customer_night_prices == 0) || (customer_weekend_night_prices == 0) || (customer_weekend_night_prices == '')) {
        $('#prices_empty_' + property_id).show();
        $('#owner_prices_empty_' + property_id).hide();
        customer_prices_given = 1;
        return false;
    }

    if ((owner_weekday_prices == '') || (owner_weekday_prices == 0) || (owner_weekend_prices == '') || (owner_weekend_prices == 0) || (owner_morning_prices == '') || (owner_morning_prices == 0) || (owner_night_prices == '') || (owner_night_prices == 0) || (owner_weekend_night_price == 0) || (owner_weekend_night_price == '')) {
        $('#owner_prices_empty_' + property_id).show();
        $('#prices_empty_' + property_id).hide();
        owner_prices_given = 1;
        return false;
    }

    if ((customer_prices_given == 0) && (owner_prices_given == 0)) {
        $('#prices_empty_' + property_id).hide();
        $('#owner_prices_empty_' + property_id).hide();

        // console.log(JSON.stringify({ 'property_id': property_id, 'status': property_status, 'property_price': weekday_prices, 'property_weekend_price': weekend_prices, 'customer_morning_prices': customer_morning_prices, 'customer_night_prices': customer_night_prices, 'property_weekend_night_price': customer_weekend_night_prices, 'owner_weekday_prices': owner_weekday_prices, 'owner_weekend_prices': owner_weekend_prices, 'owner_morning_prices': owner_morning_prices, 'owner_night_prices': owner_night_prices, 'owner_weekend_night_price': owner_weekend_night_price }));
        // return;

        if (property_status == 'approved') {
            $.ajax({
                headers: {
                    Accept: "application/json",
                    Authorization: userAuthorization
                },
                type: "PUT",
                dataType: 'json',
                crossDomain: true,
                contentType: 'application/json',
                url: APP_URL + '/admin/update-property-status',
                data: JSON.stringify({ 'property_id': property_id, 'status': property_status, 'property_price': weekday_prices, 'property_weekend_price': weekend_prices, 'customer_morning_prices': customer_morning_prices, 'customer_night_prices': customer_night_prices, 'property_weekend_night_price': customer_weekend_night_prices, 'owner_weekday_prices': owner_weekday_prices, 'owner_weekend_prices': owner_weekend_prices, 'owner_morning_prices': owner_morning_prices, 'owner_night_prices': owner_night_prices, 'owner_weekend_night_price': owner_weekend_night_price }),
                success: function (response) {
                    if (response.status == "success") {
                        swal({
                            title: "Property Approved Successfully",
                            text: "",
                            timer: 2000,
                            type: "success",
                            showConfirmButton: false
                        });
                        $('#full_accordian_' + property_id).hide();
                    } else {
                        console.log("else");
                        return false;
                    }
                },
                error: function (e) {
                    console.log(e);
                    return false;
                }
            });
        }
    }

}

function openPopupForNotes(property_id, property_status) {
    var userPhone = $.trim(window.localStorage.getItem("tboo_user_phone"));
    var userAuthorization = window.localStorage.getItem('tboo_' + userPhone + "_token");
    var userRoleId = window.localStorage.getItem('tboo_' + userPhone + "_roleid");
    var userDetails = window.localStorage.getItem('tboo_' + userPhone + "_details");
    var parseDetails = JSON.parse(userDetails);
    var appUserId = parseDetails['id'];

    var weekday_prices = $('#weekday_prices_' + property_id).val();
    var weekend_prices = $('#weekend_prices_' + property_id).val();

    var customer_morning_prices = $('#customer_morning_prices_' + property_id).val();
    var customer_night_prices = $('#customer_night_prices_' + property_id).val();

    var owner_weekday_prices = $('#owner_fullday_prices_' + property_id).val();
    var owner_weekend_prices = $('#owner_weekend_prices_' + property_id).val();
    var owner_morning_prices = $('#owner_morning_prices_' + property_id).val();
    var owner_night_prices = $('#owner_night_prices_' + property_id).val();

    var customer_prices_given = owner_prices_given = 0;

    console.log(weekday_prices + "===" + weekend_prices);

    if ((owner_weekday_prices == '') || (owner_weekday_prices == 0) || (owner_weekend_prices == '') || (owner_weekend_prices == 0) || (owner_morning_prices == '') || (owner_morning_prices == 0) || (owner_night_prices == '') || (owner_night_prices == 0)) {
        $('#prices_empty_' + property_id).show();
        return false;
    } else {
        $('#prices_empty_' + property_id).hide();
        swal({
            title: "",
            html: '<label class="control-label sr-only">Description</label>\
                            <div class="col-sm-12">\
                                <textarea id="notes_description_rejected_'+ property_id + '" class="form-control" name="notes_description_rejected" rows="5" cols="25" placeholder="Reject Reason" style="width:100%; height:auto; max-height: 250px;"></textarea>\
                                <span class="rejected_reason_error" style="display: none; font-size:15px; font-weight:bold; text-align:left; color:red;">Enter Rejected Reason</span>\
                            </div>\
                        <div class="col-lg-12" style="padding: 10px;">\
                        <button class="btn btn-info bt-color" role="button" style="background-color:#556EE6;color:#fff; width: 40%; margin: 0 auto; display: inline;" id="description_notes">Save</button>\
                        <button class="btn btn-info bt-color" style="background-color:#556EE6;color:#fff; width: 40%; margin: 0 auto; display: inline;" role="button" id="description_close">Close</button>\
                        </div>',
            showConfirmButton: false,
            onOpen: function (dObj) {
                $('#description_close').on('click', function () {
                    swal.close();
                });
                $('#description_notes').on('click', function () {
                    console.log("submit clicked");
                    console.log($('#swal2-content #notes_description_rejected_' + property_id).val());
                    var reject_reason = $('#swal2-content #notes_description_rejected_' + property_id).val();
                    console.log(reject_reason);
                    if (reject_reason.trim() == '') {
                        $('.rejected_reason_error').show();
                    } else {
                        $('.rejected_reason_error').hide();
                        $.ajax({
                            headers: {
                                Accept: "application/json",
                                Authorization: userAuthorization
                            },
                            type: "PUT",
                            dataType: 'json',
                            crossDomain: true,
                            contentType: 'application/json',
                            url: APP_URL + '/admin/update-property-status',
                            data: JSON.stringify({ 'property_id': property_id, 'status': property_status, 'property_rejected_reason': reject_reason, 'property_price': weekday_prices, 'property_weekend_price': weekend_prices, 'customer_morning_prices': customer_morning_prices, 'customer_night_prices': customer_night_prices, 'owner_weekday_prices': owner_weekday_prices, 'owner_weekend_prices': owner_weekend_prices, 'owner_morning_prices': owner_morning_prices, 'owner_night_prices': owner_night_prices }),
                            success: function (response) {
                                console.log(response);
                                if (response.status == "success") {
                                    swal({
                                        title: "Property Rejected Successfully",
                                        text: "",
                                        timer: 2000,
                                        type: "success",
                                        showConfirmButton: false
                                    });
                                    var loginUserRole = window.localStorage.getItem('tboo_' + userPhone + "_role");
                                    console.log(loginUserRole);
                                    if (loginUserRole == 'Approval Team') {
                                        assignPendingFarmHouses();
                                    } else {
                                        getAllPendingFarmHouses();
                                    }
                                } else {
                                    console.log("else");
                                    assignCarToReview();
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
                });
            }
        });
    }


}

function assignPendingDocumentsToApprovalTeam() {
    var userPhone = $.trim(window.localStorage.getItem("tboo_user_phone"));
    var userAuthorization = window.localStorage.getItem('tboo_' + userPhone + "_token");
    var userRoleId = window.localStorage.getItem('tboo_' + userPhone + "_roleid");
    var userDetails = window.localStorage.getItem('tboo_' + userPhone + "_details");
    var parseDetails = JSON.parse(userDetails);
    var appUserId = parseDetails['id'];

    var userRoleName = window.localStorage.getItem('tboo_' + userPhone + "_role");

    if (userRoleName == 'Approval Team') {
        $('#paused_details_for_approvals').hide();
        $('#show_details_to_approvals').show();
        $('#move_to_next_profile').show();

        $.ajax({
            headers: {
                Accept: "application/json",
                Authorization: userAuthorization
            },
            type: "POST",
            dataType: 'json',
            crossDomain: true,
            contentType: 'application/json',
            url: APP_URL + '/admin/assign-aadhars',
            data: JSON.stringify({ 'app_user_id': appUserId, 'role_id': userRoleId }),
            success: function (response) {
                if ((response.status == "success") && (response.message != 'No profiles to assign !!')) {

                    var pendingApprovalsHTML = '';

                    $('#move_to_next_profile').attr("onClick", "movetoNextProfile('" + appUserId + "')");
                    $('#pause_approvals').show();
                    $('#start_approvals').hide();

                    $('#customer_phone').html(response.customer_profile.customer_phone);
                    $('#customer_name').html(response.customer_profile.profile_name);
                    $('#aadhar_customer_phone').html(response.customer_profile.customer_phone);


                    var booking_start_date = splitDateTime(response.booking_details.booking_start_date).slice(0, -3);
                    var booking_end_date = splitDateTime(response.booking_details.booking_new_extend_end_date).slice(0, -3);

                    $('#booking_id').html(response.booking_details.id);
                    $('#property_name').html(capitalizeTheFirstLetterSOfEachWordWithSeperatorUnderScore(response.booking_details.property_name));
                    $('#booking_start_date').html(booking_start_date.substring(0, 12) + '' + convert24HourTo12Hour(booking_start_date.substring(12)));
                    $('#booking_end_date').html(booking_end_date.substring(0, 12) + '' + convert24HourTo12Hour(booking_end_date.substring(12)));


                    /** Customer Aadhar Front Image  */
                    if ((response.customer_profile.aadhar_front_image_url !== null) && (response.customer_profile.aadhar_front_image_url !== undefined) && (response.customer_profile.aadhar_front_image_url !== 'undefined')) {

                        pendingApprovalsHTML += '<div class="column" style="border: 1px solid black; border-radius: 5px; margin: 2px;">\
                                                <div style="font-weight: bold; font-size: 16px;">Aadhar Front Image <br />\
                                                <p>Status: <span id="img_profile_aadhar_front">' + capitalizeTheFirstLetterOfEachWord(response.customer_profile.aadhar_front_image_url_status.replace(/_/g, ' ')) + '</span></p>\
                                                </div><hr />\
                                                <div>\
                                                <a style="height:auto; max-height:450px; max-width: 450px; width: auto; display: block; margin-left: auto; margin-right: auto; cursor:pointer;" class="myImgModal"  onClick="openImageInSwal(\'Adhaar Front Image\', \'' + response.customer_profile.aadhar_front_image_url + '\');" >\
                                                    <img src="'+ response.customer_profile.aadhar_front_image_url.replace('https://s3.ap-south-2.amazonaws.com/ld-prod-image-urls3', 'https://d10uth61hedy2t.cloudfront.net') + '" alt="Snow" style="width:50%;"><br />\
                                                </div>\
                                                <div class="approval_btns">\
                                                    <button style="background-color: #008000; color: #ffffff;" id="approve_aadharfront_' + response.customer_profile.app_user_id + '" onClick="updateBookingProfileStatus(\'approved\', \'' + response.customer_profile.app_user_id + '\', \'aadhar_front_image_url_status\', \'img_profile_aadhar_front\')">Approve</button> &nbsp; \
                                                    <button style="background-color: #f30d0d; color: #ffffff;" id="reject_aadharfront_' + response.customer_profile.app_user_id + '" onClick="updateBookingProfileStatus(\'rejected\', \'' + response.customer_profile.app_user_id + '\', \'aadhar_front_image_url_status\', \'img_profile_aadhar_front\')">Reject</button> \
                                                </div>\
                                            </div>';
                    } else {
                        pendingApprovalsHTML += '<div class="column" style="border: 1px solid black; border-radius: 5px; margin: 2px;">\
                                                <div style="font-weight: bold; font-size: 16px;">Aadhar Front Image <br />\
                                                <p style="color: red;">Status: NOT UPLOADED</p>\
                                                </div><hr />\
                                                <img src="images/no_document_image.jpg" alt="Snow" style="width:50%">\
                                            </div>';
                    }

                    /** Customer Aadhar Back Image  */
                    if ((response.customer_profile.aadhar_back_image_url !== null) && (response.customer_profile.aadhar_back_image_url !== undefined) && (response.customer_profile.aadhar_back_image_url !== 'undefined')) {
                        pendingApprovalsHTML += '<div class="column" style="border: 1px solid black; border-radius: 5px; margin: 2px;">\
                                                <div style="font-weight: bold; font-size: 16px;">Aadhar Back Image <br />\
                                                <p>Status: <span id="img_profile_aadhar_back">' + capitalizeTheFirstLetterOfEachWord(response.customer_profile.aadhar_back_image_url_status.replace(/_/g, ' ')) + '</span></p>\
                                                </div><hr />\
                                                <div>\
                                                <a style="height:auto; max-height:450px; max-width: 450px; width: auto; display: block; margin-left: auto; margin-right: auto; cursor:pointer;" class="myImgModal"  onClick="openImageInSwal(\'Adhaar Back Image\', \'' + response.customer_profile.aadhar_back_image_url + '\');" >\
                                                    <img src="'+ response.customer_profile.aadhar_back_image_url.replace('https://s3.ap-south-2.amazonaws.com/ld-prod-image-urls3', 'https://d10uth61hedy2t.cloudfront.net') + '" alt="Snow" style="width:50%;"></a><br />\
                                                </div>\
                                                <div class="approval_btns">\
                                                    <button style="background-color: #008000; color: #ffffff;" id="approve_aadharback_' + response.customer_profile.app_user_id + '" onClick="updateBookingProfileStatus(\'approved\', \'' + response.customer_profile.app_user_id + '\', \'aadhar_back_image_url_status\', \'img_profile_aadhar_back\')">Approve</button> &nbsp; \
                                                    <button style="background-color: #f30d0d; color: #ffffff;" id="reject_aadharback_' + response.customer_profile.app_user_id + '" onClick="updateBookingProfileStatus(\'rejected\', \'' + response.customer_profile.app_user_id + '\', \'aadhar_back_image_url_status\', \'img_profile_aadhar_back\')">Reject</button> \
                                                </div>\
                                            </div>';
                    } else {
                        pendingApprovalsHTML += '<div class="column" style="border: 1px solid black; border-radius: 5px; margin: 2px;">\
                                                <div style="font-weight: bold; font-size: 16px;">Aadhar Back Image <br />\
                                                <p style="color: red;">Status: NOT UPLOADED</p>\
                                                </div><hr />\
                                                <img src="images/no_document_image.jpg" alt="Snow" style="width:50%">\
                                            </div>';
                    }

                    /** Customer Profile Image  */
                    if ((response.customer_profile.profile_photo_url !== null) && (response.customer_profile.profile_photo_url !== undefined) && (response.customer_profile.profile_photo_url !== 'undefined')) {
                        pendingApprovalsHTML += '<div class="column" style="border: 1px solid black; border-radius: 5px; margin: 2px;">\
                                                <div style="font-weight: bold; font-size: 16px;">Profile Image <br />\
                                                    <p>Status: <span id="img_profile_pic">' + capitalizeTheFirstLetterOfEachWord(response.customer_profile.profile_photo_url_status.replace(/_/g, ' ')) + '</span></p>\
                                                </div><hr />\
                                                <div>\
                                                <a style="height:auto; max-height:450px; max-width: 450px; width: auto; display: block; margin-left: auto; margin-right: auto; cursor:pointer;" class="myImgModal"  onClick="openImageInSwal(\'Profile Image\', \'' + response.customer_profile.profile_photo_url + '\');" >\
                                                    <img src="'+ response.customer_profile.profile_photo_url.replace('https://s3.ap-south-2.amazonaws.com/ld-prod-image-urls3', 'https://d10uth61hedy2t.cloudfront.net') + '" alt="Snow" style="width:50%"></a><br />\
                                                </div>\
                                                <div class="approval_btns">\
                                                    <button style="background-color: #008000; color: #ffffff;" id="approve_profile_' + response.customer_profile.app_user_id + '" onClick="updateBookingProfileStatus(\'approved\', \'' + response.customer_profile.app_user_id + '\', \'profile_photo_url_status\', \'img_profile_pic\')">Approve</button> &nbsp; \
                                                    <button style="background-color: #f30d0d; color: #ffffff;" id="reject_profile_' + response.customer_profile.app_user_id + '" onClick="updateBookingProfileStatus(\'rejected\', \'' + response.customer_profile.app_user_id + '\', \'profile_photo_url_status\', \'img_profile_pic\')">Reject</button> \
                                                </div>\
                                            </div>';
                    } else {
                        pendingApprovalsHTML += '<div class="column" style="border: 1px solid black; border-radius: 5px; margin: 2px;">\
                                                <div style="font-weight: bold; font-size: 16px;">Profile Image <br />\
                                                <p style="color: red;">Status: NOT UPLOADED</p>\
                                                </div><hr />\
                                                <img src="images/no_document_image.jpg" alt="Snow" style="width:50%">\
                                            </div>';
                    }

                    /* customer adhaar_json_response */
                    //if (response.customer_profile.adhaar_json_response != '') {
                    if ((response.customer_profile.adhaar_json_response !== null) && (response.customer_profile.adhaar_json_response !== undefined) && (response.customer_profile.adhaar_json_response !== 'undefined')) {
                        $('#customer_aadhar_details').show();
                        $('#customer_non_aadhar_details').hide();
                        var customerProfileAadharJSON = $.parseJSON(response.customer_profile.adhaar_json_response);
                        $('#aadhar_customer_name').html(customerProfileAadharJSON['name']);
                        $('#aadhar_father_name').html(customerProfileAadharJSON['care_of']);
                        $('#aadhar_dob').html(customerProfileAadharJSON['dob']);
                        $('#aadhar_address').html(customerProfileAadharJSON['address']);
                    }
                    $('#customer_profile_details').html(pendingApprovalsHTML);

                    /* All Customers Aadhars Approval */
                    var aadharApprovalsHTML = '';
                    var booking_aadhars_count = 0;

                    //if ((response.booking_aadhars !== null) && (response.booking_aadhars !== undefined) && (response.booking_aadhars !== 'undefined')) {
                    if (response.booking_aadhars.length > 0) {
                        booking_aadhars_count = 1;
                        $.each(response.booking_aadhars, function (key, value) {
                            if ((value.attribute_value !== null) && (value.attribute_value !== undefined) && (value.attribute_value !== 'undefined')) {

                                var showAadharApprovalButton = '';
                                var showAadharRejectButton = '';

                                aadharApprovalsHTML += '<div class="column" style="border: 1px solid black; border-radius: 5px; margin: 2px;">\
                                                    <div style="font-weight: bold; font-size: 16px;">'+ capitalizeTheFirstLetterOfEachWord(value.attribute_name.replace(/_/g, ' ')) + ' Image <br />\
                                                    <p>Status: <span id="img_attribute_status_'+ value.id + '">' + capitalizeTheFirstLetterOfEachWord(value.attribute_status.replace(/_/g, ' ')) + '</span></p>\
                                                    </div><hr />\
                                                    <div>\
                                                    <a style="height:auto; max-height:450px; max-width: 450px; width: auto; display: block; margin-left: auto; margin-right: auto; cursor:pointer;" class="myImgModal"  onClick="openImageInSwal(\''+ capitalizeTheFirstLetterOfEachWord(value.attribute_name.replace(/_/g, ' ')) + ' Image\', \'' + value.attribute_value + '\');" >\
                                                        <img src="'+ value.attribute_value.replace('https://s3.ap-south-2.amazonaws.com/ld-prod-image-urls3', 'https://d10uth61hedy2t.cloudfront.net') + '" alt="Snow" style="width:50%"</a><br />\
                                                    </div>\
                                                    <div class="approval_btns">\
                                                        <button style="background-color: #008000; color: #ffffff; '+ showAadharApprovalButton + '" id="approve_button_' + value.id + '" onClick="updateBookingAttributeStatus(\'approved\', \'' + value.id + '\', \'' + value.attribute_name + '\')">Approve</button> &nbsp; \
                                                        <button style="background-color: #f30d0d; color: #ffffff; '+ showAadharRejectButton + '" id="reject_button_' + value.id + '" onClick="updateBookingAttributeStatus(\'rejected\', \'' + value.id + '\', \'' + value.attribute_name + '\')">Reject</button> \
                                                    </div>\
                                                </div>';


                            } else {
                                aadharApprovalsHTML += '<div class="column">\
                                                <img src="images/no_document_image.jpg" alt="Snow" style="width:50%"><br>\
                                                <span style="color: red; font-weight: bold;">'+ capitalizeTheFirstLetterOfEachWord(value.attribute_name.replace(/_/g, ' ')) + ' NOT UPLOADED</span>\
                                            </div>';
                            }
                        });
                    }
                    /* Show Guest Aadhar Details if Verified by OTP */
                    //if (response.booking_details.guest_adhaar_details != '') {
                    // if ((response.booking_details.guest_adhaar_details !== null) && (response.booking_details.guest_adhaar_details !== undefined) && (response.booking_details.guest_adhaar_details !== 'undefined')) {
                    //     var showGuestAadharApprovalButton = '';
                    //     var showGuestAadharRejectButton = '';

                    //     var bookingIdForGuestApprovals = response.booking_details.id;

                    //     var parseJSONGuestAdhaarDetails = $.parseJSON(response.booking_details.guest_adhaar_details);
                    //     aadharApprovalsHTML = '<div class="column" style="border: 1px solid black; border-radius: 5px; margin: 2px; text-align: left;">';
                    //     aadharApprovalsHTML += '<div><b>Profile Name: </b>' + parseJSONGuestAdhaarDetails[0]['aadhar_api_returned_name'] + '</div><br />';
                    //     aadharApprovalsHTML += '<div><b>Aadhar Number: </b>' + parseJSONGuestAdhaarDetails[0]['aadhar_number'] + '</div><br />';
                    //     aadharApprovalsHTML += '<div><b>Date of Birth: </b>' + parseJSONGuestAdhaarDetails[0]['aadhar_api_returned_dob'] + '</div><br />';
                    //     aadharApprovalsHTML += '<div><b>Address: </b><br />' + parseJSONGuestAdhaarDetails[0]['address'] + '</div>';
                    //     aadharApprovalsHTML += '</div>';

                    //     aadharApprovalsHTML += '<div class="column" style="margin: 2px; text-align: left;"><img src=' + parseJSONGuestAdhaarDetails[0]['aadhar_image_url'] + ' />\
                    //         <div class="approval_btns">\
                    //         <button style="background-color: #008000; color: #ffffff; '+ showGuestAadharApprovalButton + '" id="approve_button_0" onClick="updateBookingAttributeStatus(\'approved\', 0, \'Guest Aadhar Photo\', ' + bookingIdForGuestApprovals + ')">Approve</button> &nbsp; \
                    //         <button style="background-color: #f30d0d; color: #ffffff; '+ showGuestAadharRejectButton + '" id="reject_button_0" onClick="updateBookingAttributeStatus(\'rejected\', 0, \'Guest Aadhar Photo\', ' + bookingIdForGuestApprovals + ')">Reject</button> \
                    //     </div>\
                    //     </div>'
                    // }

                    if ((response.booking_details.guest_adhaar_details !== null) && (response.booking_details.guest_adhaar_details !== undefined) && (response.booking_details.guest_adhaar_details !== 'undefined') && (booking_aadhars_count == 0)) {
                        var showGuestAadharApprovalButton = '';
                        var showGuestAadharRejectButton = '';

                        var bookingIdForGuestApprovals = response.booking_details.id;

                        var parseJSONGuestAdhaarDetails = $.parseJSON(response.booking_details.guest_adhaar_details);
                        aadharApprovalsHTML = '<div class="column" style="border: 1px solid black; border-radius: 5px; margin: 2px; text-align: left;">';
                        aadharApprovalsHTML += '<div><b>Profile Name: </b>' + parseJSONGuestAdhaarDetails[0]['aadhar_api_returned_name'] + '</div><br />';
                        aadharApprovalsHTML += '<div><b>Aadhar Number: </b>' + parseJSONGuestAdhaarDetails[0]['aadhar_number'] + '</div><br />';
                        aadharApprovalsHTML += '<div><b>Date of Birth: </b>' + parseJSONGuestAdhaarDetails[0]['aadhar_api_returned_dob'] + '</div><br />';
                        aadharApprovalsHTML += '<div><b>Address: </b><br />' + parseJSONGuestAdhaarDetails[0]['address'] + '</div>';
                        aadharApprovalsHTML += '</div>';

                        aadharApprovalsHTML += '<div class="column" style="margin: 2px; text-align: left;"><img src=' + parseJSONGuestAdhaarDetails[0]['aadhar_image_url'] + ' />\
                            <div class="approval_btns">\
                            <button style="background-color: #008000; color: #ffffff; '+ showGuestAadharApprovalButton + '" id="approve_button_0" onClick="updateBookingAttributeStatus(\'approved\', 0, \'Guest Aadhar Photo\', ' + bookingIdForGuestApprovals + ')">Approve</button> &nbsp; \
                            <button style="background-color: #f30d0d; color: #ffffff; '+ showGuestAadharRejectButton + '" id="reject_button_0" onClick="updateBookingAttributeStatus(\'rejected\', 0, \'Guest Aadhar Photo\', ' + bookingIdForGuestApprovals + ')">Reject</button> \
                        </div>\
                        </div>';
                    }
                    $('#all_other_aadhar_details').html(aadharApprovalsHTML);
                } else {
                    $('#show_details_to_approvals').hide();
                    $('#move_to_next_profile').hide();
                    $('#no_pending_profiles').show();
                }
            },
            error: function (e) {
                console.log(e);
                //redirectToPage('index');
                return false;
            }
        });
    } else {
        $('#show_to_admin').show();
    }


}

function movetoNextProfile(appUserId) {
    var userPhone = $.trim(window.localStorage.getItem("tboo_user_phone"));
    var userAuthorization = window.localStorage.getItem('tboo_' + userPhone + "_token");
    var userDetails = window.localStorage.getItem('tboo_' + userPhone + "_details");
    var parseDetails = JSON.parse(userDetails);

    $.ajax({
        headers: {
            Accept: "application/json",
            Authorization: userAuthorization
        },
        type: "PUT",
        dataType: 'json',
        crossDomain: true,
        contentType: 'application/json',
        url: APP_URL + '/admin/update-assign-status?approval_app_user_id=' + appUserId,
        //data: JSON.stringify({"app_user_id": appUserId, "key": keyName, "value": profileStatus }),
        success: function (response) {
            document.location.href = "pending_documents.html";
        }
    });
}

function updateBookingProfileStatus(profileStatus, appUserId, keyName, updateCurrentdivId) {
    var userPhone = $.trim(window.localStorage.getItem("tboo_user_phone"));
    var userAuthorization = window.localStorage.getItem('tboo_' + userPhone + "_token");
    var userDetails = window.localStorage.getItem('tboo_' + userPhone + "_details");
    var parseDetails = JSON.parse(userDetails);
    //$('#' + updateCurrentdivId).html(capitalizeTheFirstLetterOfEachWord(profileStatus.replace(/_/g, ' ')));

    $.ajax({
        headers: {
            Accept: "application/json",
            Authorization: userAuthorization
        },
        type: "PUT",
        dataType: 'json',
        crossDomain: true,
        contentType: 'application/json',
        url: APP_URL + '/admin/update-user-documents',
        data: JSON.stringify({ "app_user_id": appUserId, "key": keyName, "value": profileStatus }),
        success: function (response) {
            $('#' + updateCurrentdivId).html(capitalizeTheFirstLetterOfEachWord(profileStatus.replace(/_/g, ' ')));
            swal({
                title: "Profile Updated Successfully",
                text: "",
                timer: 2000,
                type: "success",
                showConfirmButton: false
            });
            return false;
        }
    });
}

function updateBookingAttributeStatus(attributeStatus, attributeId, attributeName, bookingId = 0) {
    var userPhone = $.trim(window.localStorage.getItem("tboo_user_phone"));
    var userAuthorization = window.localStorage.getItem('tboo_' + userPhone + "_token");
    var userDetails = window.localStorage.getItem('tboo_' + userPhone + "_details");
    var parseDetails = JSON.parse(userDetails);
    //$('#img_attribute_status_' + attributeId).html(capitalizeTheFirstLetterOfEachWord(attributeStatus.replace(/_/g, ' ')));

    var postJSON = '';
    if (bookingId > 0) {
        postJSON = JSON.stringify({ "booking_id": bookingId, "status": attributeStatus });
    } else {
        postJSON = JSON.stringify({ "attribute_id": attributeId, "status": attributeStatus });
    }

    $.ajax({
        headers: {
            Accept: "application/json",
            Authorization: userAuthorization
        },
        type: "PUT",
        dataType: 'json',
        crossDomain: true,
        contentType: 'application/json',
        url: APP_URL + '/admin/update-booking-aadhar-status',
        data: postJSON,
        success: function (response) {
            $('#img_attribute_status_' + attributeId).html(capitalizeTheFirstLetterOfEachWord(attributeStatus.replace(/_/g, ' ')));
            swal({
                title: capitalizeTheFirstLetterOfEachWord(attributeName.replace(/_/g, ' ')) + " Updated Successfully",
                text: "",
                timer: 2000,
                type: "success",
                showConfirmButton: false
            });
            return false;
        }
    });
}

function pauseMyApprovals() {
    var userPhone = $.trim(window.localStorage.getItem("tboo_user_phone"));
    var userAuthorization = window.localStorage.getItem('tboo_' + userPhone + "_token");
    var userDetails = window.localStorage.getItem('tboo_' + userPhone + "_details");
    var parseDetails = JSON.parse(userDetails);
    var appUserId = parseDetails['id'];

    $('#pause_approvals').hide();
    $('#start_approvals').show();

    $.ajax({
        headers: {
            Accept: "application/json",
            Authorization: userAuthorization
        },
        type: "DELETE",
        dataType: 'json',
        crossDomain: true,
        contentType: 'application/json',
        url: APP_URL + '/admin/remove-assign-doc?app_user_id=' + appUserId,
        //data: JSON.stringify({"app_user_id": appUserId, "key": keyName, "value": profileStatus }),
        success: function (response) {
            $('#paused_details_for_approvals').show();
            $('#show_details_to_approvals').hide();
        }
    });
}
/* End of Pending Approvals */

/* FarmHouse Status Screens */
var allGlobalRegions = '';
function getAllRegions() {
    var userPhone = $.trim(window.localStorage.getItem("tboo_user_phone"));
    var userAuthorization = window.localStorage.getItem('tboo_' + userPhone + "_token");
    var userDetails = window.localStorage.getItem('tboo_' + userPhone + "_details");
    var parseDetails = JSON.parse(userDetails);

    var propertyStatus = $('#selected_property_status').val();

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
        data: {},
        success: function (response) {
            if (response.status == "success") {
                allGlobalRegions = response.results;
                //var all_regions = '<ul class="nav nav-Pro-invest nav-Pro-invest-custom" role="tablist">';
                var all_regions = '';
                var region_subs_details = '';
                var region_count = 0;
                $.each(response.results, function (key, value) {
                    var regionActive = (region_count == 0) ? 'active' : '';
                    all_regions += '<li class="nav-item mrr20" role="presentation">\
                                    <a class="nav-link padtb10 '+ regionActive + '" data-bs-toggle="tab" role="tab" aria-selected="false" tabindex="-1" id="highlight_' + key + '" style="cursor: pointer;" onClick="getRegionAreas(\'' + key + '\', \'' + propertyStatus + '\')">\
                                        <span class="d-sm-block tb-view">'+ capitalizeTheFirstLetterOfEachWord(key.replace(/_/g, ' ')) + '</span>\
                                    </a>\
                                </li>';
                    if (region_count == 0) {
                        console.log(region_count);
                        getRegionAreas(key);
                    }
                    // if (Object.keys(response.results).length == (region_count + 1)) {
                    //     all_regions += '</ul>';
                    // }
                    region_count++;
                });
                $('#all_regions').html(all_regions);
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

function getRegionAreas(regionName) {

    var propertyStatus = $('#selected_property_status').val();
    $('.reject-formhouse-list').html();
    var regionsList = '';
    var firstCityInRegion = 'Hyderabad';
    var onClickMethodCall = '';

    if (regionName in allGlobalRegions) {
        if (allGlobalRegions[regionName].length > 0) {
            $.each(allGlobalRegions[regionName], function (key, value) {
                if (filenameWithoutExtension == 'farmhouse_status') {
                    getPropertiesByStatus(regionName);
                    // onClickMethodCall = 'getPropertiesByStatus';
                    // if ((value !== null) && (value !== undefined) && (value !== 'undefined')) {
                    //     regionsList += '<li><a style="cursor: pointer;" onClick="' + onClickMethodCall + '(\'' + value + '\')">' + value + '</a></li>';
                    //     if (key == 0) {
                    //         firstCityInRegion = value;
                    //     }
                    // }
                }
                if (filenameWithoutExtension == 'farmhouses_bookings') {
                    onClickMethodCall = 'getBookingsByStatus';
                    if ((value !== null) && (value !== undefined) && (value !== 'undefined')) {
                        regionsList += '<li><a style="cursor: pointer;" onClick="' + onClickMethodCall + '(\'' + value + '\')">' + value + '</a></li>';
                        if (key == 0) {
                            firstCityInRegion = value;
                        }
                    }
                }

                if (filenameWithoutExtension == 'online_farmhouses') {
                    onClickMethodCall = 'getBookingsOnlineOfflineProperties';
                    if ((value !== null) && (value !== undefined) && (value !== 'undefined')) {
                        regionsList += '<li><a style="cursor: pointer;" onClick="' + onClickMethodCall + '(\'' + value + '\',\'online\')">' + value + '</a></li>';
                        if (key == 0) {
                            firstCityInRegion = value;
                        }
                    }
                }

                if (filenameWithoutExtension == 'offline_farmhouses') {
                    onClickMethodCall = 'getBookingsOnlineOfflineProperties';
                    if ((value !== null) && (value !== undefined) && (value !== 'undefined')) {
                        regionsList += '<li><a style="cursor: pointer;" onClick="' + onClickMethodCall + '(\'' + value + '\',\'offline\')">' + value + '</a></li>';
                        if (key == 0) {
                            firstCityInRegion = value;
                        }
                    }
                }
            });
            $('.reject-formhouse-list').html(regionsList);

            if (filenameWithoutExtension == 'farmhouse_status') {
                getPropertiesByStatus(firstCityInRegion)
            }
            if (filenameWithoutExtension == 'farmhouses_bookings') {
                getBookingsByStatus(firstCityInRegion)
            }
            if (filenameWithoutExtension == 'online_farmhouses') {
                getBookingsOnlineOfflineProperties(firstCityInRegion, 'online')
            }
            if (filenameWithoutExtension == 'offline_farmhouses') {
                getBookingsOnlineOfflineProperties(firstCityInRegion, 'offline')
            }

        } else {
            regionsList = 'NO Regions Mentioned';
            console.log(regionsList);
            $('.reject-formhouse-list').html('');
            $('#farmhouse_status_items').html("<span style='text-align: center; font-size: 15px;color: red; font-weight: bold;'>NO DATA FOUND</span>");
        }
    }
}

function getBookingsOnlineOfflineProperties(region, type) {
    var propertyStatus = $('#selected_property_status').val();
    var userPhone = $.trim(window.localStorage.getItem("tboo_user_phone"));
    var userAuthorization = window.localStorage.getItem('tboo_' + userPhone + "_token");
    var userDetails = window.localStorage.getItem('tboo_' + userPhone + "_details");
    var parseDetails = JSON.parse(userDetails);

    $('#all_regions').val(region);

    var propertyType = (type == 'online') ? 'online-properties' : 'offline-properties';
    $.ajax({
        headers: {
            Accept: "application/json",
            Authorization: userAuthorization
        },
        type: "GET",
        dataType: 'json',
        crossDomain: true,
        contentType: 'application/json',
        //url: APP_URL + '/admin/' + propertyType + '?location=' + region,
        url: APP_URL + '/admin/' + propertyType,
        data: {},
        success: function (response) {
            console.log(response);
            $('#farmhouse_status_items').html('');
            if (response.status == "success") {
                console.log(response.results);
                $('#region_wise_count').html(0);
                if (response.results.length > 0) {
                    $('#region_wise_count').html(response.count);
                    console.log("adsfasdfasfd");
                    var farmhouse_status_items = '';
                    $.each(response.results, function (key, value) {

                        var booking_start_date = ''
                        var booking_end_date = ''

                        // href="property_details.html?property_id='+ btoa(value.id) + '"
                        farmhouse_status_items += '<div class="col-xl-12">\
                                    <div class="reject-formhouse-1">\
                                        <a>\
                                            <div class="reject-space">\
                                                <div class="row">\
                                                    <div class="col-xl-2 col-lg-2 col-4">\
                                                        <img src="'+ value.farmhouse_front_view + '" alt="image" class="total-img img-fluid">\
                                                    </div>\
                                                    <div class="col-xl-10 col-lg-10 col-8">\
                                                        <div class="row">\
                                                            <div class="col-xl-9 col-lg-9 col-12 paddlefttop">\
                                                                <p><b>'+ capitalizeTheFirstLetterSOfEachWordWithSeperatorUnderScore(value.property_name) + '</b></p>\
                                                                <p><b>'+ region + '</b></p>\
                                                                <p>Partner Number : '+ value.owner_phone + '</p>\
                                                                <p>Alternate Number : '+ value.property_alternate_number + '</p>\
                                                                <p>Watchman Number : '+ value.property_watch_man_number + '</p>\
                                                            </div>\
                                                            <div class="col-xl-3 col-lg-3 col-12 paddlefttop">\
                                                                <div class="reject-list2">\
                                                                    <p><strong>Weekday Price : '+ value.property_price + '</strong></p>\
                                                                    <p><strong>Weekend Price : '+ value.property_weekend_price + '</strong></p>\
                                                                </div>\
                                                            </div>';

                        var offlineHoursHTML = '';
                        if (((value.property_offline_timings !== null) && (value.property_offline_timings !== undefined) && (value.property_offline_timings !== 'undefined')) && (type == 'offline')) {
                            var offlineHoursArrary = $.parseJSON(value.property_offline_timings).reverse();
                            farmhouse_status_items += '<br />';


                            offlineHoursHTML += '<div class="container" style="overflow-y: scroll; max-height: 300px;">\
                                    <hr style="border: 2px solid #0c00ff;">\
                                    <h4>Offline Days with Reason</h4>\
                                    <hr style="border: 2px solid #0c00ff;">\
                                    <table class="table table-bordered">\
                                        <thead>\
                                        <tr>\
                                            <th>Title</th>\
                                            <th>Start Date</th>\
                                            <th>End Date</th>\
                                            <th>Reason</th>\
                                        </tr>\
                                        </thead>\
                                        <tbody>';

                            $.each(offlineHoursArrary, function (key, value) {
                                var offlineTitle = ((value.title !== null) && (value.title !== undefined) && (value.title !== 'undefined') && (value.title != 'null')) ? value.title : 'Not Provided';
                                var offlineStartDate = ((value.start_date !== null) && (value.start_date !== undefined) && (value.start_date !== 'undefined') && (value.start_date != 'null')) ? value.start_date : 'Not Provided';
                                var offlineEndDate = ((value.end_date !== null) && (value.end_date !== undefined) && (value.end_date !== 'undefined') && (value.end_date != 'null')) ? value.end_date : 'Not Provided';
                                var offlineReason = ((value.reason !== null) && (value.reason !== undefined) && (value.reason !== 'undefined') && (value.reason != 'null')) ? value.reason : 'Not Provided';
                                offlineHoursHTML += '<tr>\
                                            <td>'+ offlineTitle + '</td>\
                                            <td>'+ offlineStartDate + '</td>\
                                            <td>'+ offlineEndDate + '</td>\
                                            <td>'+ offlineReason + '</td>\
                                        </tr>';
                            });
                            offlineHoursHTML += '</tbody>\
                                    </table>\
                                    </div>';
                        }

                        farmhouse_status_items += offlineHoursHTML + '</div>\
                                                    </div>\
                                                </div>\
                                            </div>\
                                        </a>\
                                    </div>\
                                </div>';



                    });


                    $('#farmhouse_status_items').html(farmhouse_status_items);
                } else {
                    $('#farmhouse_status_items').html("<span style='text-align: center; font-size: 15px;color: red; font-weight: bold;'>NO DATA FOUND</span>");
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

function deleteThisProperty(propertyId) {
    Swal.fire({
      title: "Are you sure?",
      text: "Do you want to delete?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Yes, do it!",
      cancelButtonText: "Cancel"
    }).then((result) => {
      if (result.isConfirmed) {
        var propertyStatus = $('#selected_property_status').val();
        var userPhone = $.trim(window.localStorage.getItem("tboo_user_phone"));
        var userAuthorization = window.localStorage.getItem('tboo_' + userPhone + "_token");
        var userDetails = window.localStorage.getItem('tboo_' + userPhone + "_details");
        var parseDetails = JSON.parse(userDetails);

        $.ajax({
            headers: {
                Accept: "application/json",
                Authorization: userAuthorization
            },
            type: "DELETE",
            dataType: 'json',
            crossDomain: true,
            contentType: 'application/json',
            url: APP_URL + '/admin/delete-property?property_id=' + propertyId,
            data: {},
            success: function (response) {
                $('#farmhouse_' + propertyId).hide();
                Swal.fire({
                    title: "Property Deleted Successfully",
                    text: "",
                    timer: 2000,
                    icon: "success",
                    showConfirmButton: false
                });
                
                return false;
            }
        });
      } else {
        console.log("Cancelled to delete");
      }
    });
}

function getPropertiesByStatus(selectedCity = '') {

    var regionName = (selectedCity == '') ? $('#all_regions').val() : defaultCityInRegion;
    $('#all_regions').val(regionName);

    var propertyStatus = $('#selected_property_status').val();
    var userPhone = $.trim(window.localStorage.getItem("tboo_user_phone"));
    var userAuthorization = window.localStorage.getItem('tboo_' + userPhone + "_token");
    var userDetails = window.localStorage.getItem('tboo_' + userPhone + "_details");
    var parseDetails = JSON.parse(userDetails);

    if (regionName != 'select') {
        $('#selected_property_status').prop('disabled', false);
        $.ajax({
            headers: {
                Accept: "application/json",
                Authorization: userAuthorization
            },
            type: "GET",
            dataType: 'json',
            crossDomain: true,
            contentType: 'application/json',
            url: APP_URL + '/admin/property-by-status?status=' + propertyStatus + '&program_id=1',
            data: {},
            success: function (response) {
                console.log(response);
                $('#farmhouse_status_items').html('');
                if (response.status == "success") {
                    console.log(response.property_details);
                    $('#region_wise_count').html(0);
                    if (response.property_details.length > 0) {
                        $('#region_wise_count').html(response.count);

                        var farmhouse_status_items = '';
                        $.each(response.property_details, function (key, value) {
                            //   href="property_details.html?property_id='+ btoa(value.property_id) + '"
                            farmhouse_status_items += '<div class="col-lg-12" id="farmhouse_'+value.property_id+'">\
                                                    <div class="reject-formhouse-1">\
                                                        <a style="cursor: pointer;">\
                                                            <div class="reject-space">\
                                                                <h5><strong>'+ capitalizeTheFirstLetterSOfEachWordWithSeperatorUnderScore(value.property_name) + '</strong></h5>\
                                                                <p>Owner Number: '+ value.owner_phone + '</p>\
                                                                <p>'+ regionName + '</p>\
                                                                <p style="text-align: right;"><b>Property Status : '+ capitalizeTheFirstLetterSOfEachWordWithSeperatorUnderScore(value.property_status) + '</b></p>\
                                                                <p style="text-align: right;"><img onClick="deleteThisProperty('+value.property_id+')" src="images/trash_property.png" style="height: 20px; width: 20px;" id="delete_'+value.property_id+'" /></p>\
                                                            </div>\
                                                        </a>\
                                                    </div>\
                                                </div>';
                        });

                        $('#farmhouse_status_items').html(farmhouse_status_items);
                    } else {
                        $('#farmhouse_status_items').html("<span style='text-align: center; font-size: 15px;color: red; font-weight: bold;'>NO DATA FOUND</span>");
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
    } else {
        $('#selected_property_status').prop('disabled', true);
        $('#farmhouse_status_items').html('');
        $('#selected_property_status').val('all');
    }
}

function getBookingsByStatus(selectedCity = '') {
    var regionName = (selectedCity == '') ? $('#all_regions').val() : defaultCityInRegion;
    $('#all_regions').val(regionName);

    var propertyStatus = $('#selected_property_status').val();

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
        url: APP_URL + '/admin/property-bookings?status=' + propertyStatus,
        data: {},
        success: function (response) {
            console.log(response);
            $('#farmhouse_status_items').html('');
            if (response.status == "success") {
                console.log(response.results);
                $('#region_wise_count').html(0);
                if (response.results.length > 0) {
                    $('#region_wise_count').html(response.count);
                    var farmhouse_status_items = '';
                    $.each(response.results, function (key, value) {

                        //console.log(value.booking_id + "===" + value.booking_new_extend_end_date);

                        var showCancelButton = 'display: none;';
                        if ((value.booking_status != 'canceled') && (value.booking_status != 'vacated')) {
                            showCancelButton = 'display: block;';
                        }

                        var booking_start_date = splitDateTime(value.booking_start_date).slice(0, -3);
                        var booking_end_date = splitDateTime(value.booking_new_extend_end_date).slice(0, -3);
                        var user_alternate_number = ((value.customer_alternate_phone !== null) && (value.customer_alternate_phone !== undefined) && (value.customer_alternate_phone !== 'undefined')) ? value.customer_alternate_phone : 'N/A';

                        var bookingAddOns = '';
                        var bookingAddOnsHTML = '';
                        if (value.booking_addons_json !== '') {

                            bookingAddOns = JSON.parse(value.booking_addons_json);
                            $.each(bookingAddOns, function (addon_name, addon_price) {
                                var personCount = 0;
                                if (addon_price.attribute_name == 'addon_extra_person') {
                                    personCount = ' (Count: ' + addon_price.count + ')';
                                    bookingAddOnsHTML += capitalizeTheFirstLetterSOfEachWordWithSeperatorUnderScore(addon_price.attribute_name.replace('addon_', '')) + ': ₹ ' + addon_price.attribute_value + personCount + "<br />";
                                } else {
                                    bookingAddOnsHTML += capitalizeTheFirstLetterSOfEachWordWithSeperatorUnderScore(addon_price.attribute_name.replace('addon_', '')) + ': ₹ ' + addon_price.attribute_value + "<br />";
                                }
                            });
                            bookingAddOnsHTML += '<br /><b>Total AddOns Amount:</b>₹ ' + value.booking_addons_amount;
                        }

                        bookingAddOnsHTML = (bookingAddOnsHTML == '') ? '<font style="color: red;">NO AddOns Added for this Booking</font>' : bookingAddOnsHTML;

                        // href="booking_details.html?booking_id='+ btoa(value.booking_id) + '"
                        farmhouse_status_items += '<div class="col-xl-12">\
                                    <div class="reject-formhouse-1">\
                                            <div class="reject-space">\
                                                <div class="row">\
                                                    <div class="col-xl-2 col-lg-2 col-4">\
                                                        <a href="booking_details.html?booking_id='+ btoa(value.booking_id) + '" target="_blank"><img src="' + value.farmhouse_front_view + '" alt="image" class="total-img img-fluid"></a>\
                                                    </div>\
                                                    <div class="col-xl-10 col-lg-10 col-8">\
                                                        <div class="row">\
                                                            <a href="booking_details.html?booking_id='+ btoa(value.booking_id) + '" target="_blank">\
                                                                <div class="col-xl-8 col-lg-8 col-12 paddlefttop">\
                                                                    <h5><strong>Booking Id: ' + value.booking_id + '</strong></h5>\
                                                                    <p>'+ capitalizeTheFirstLetterSOfEachWordWithSeperatorUnderScore(value.property_name) + '</p>\
                                                                    <p>'+ regionName + '</p>\
                                                                    <p>Customer Number : '+ value.customer_number + '</p>\
                                                                    <p>Customer Alternate Number : '+ user_alternate_number + '</p>\
                                                                    <p>Partner Number : '+ value.property_alternate_number + '</p>\
                                                                    <p>Watchman Number : '+ value.property_watch_man_number + '</p>\
                                                                </div>\
                                                            </a>\
                                                            <div class="paddlefttop">\
                                                                <div class="reject-list2">\
                                                                    <p>'+ booking_start_date.substring(0, 12) + '' + convert24HourTo12Hour(booking_start_date.substring(12)) + ' <span class="space-bottom">' + value.booking_hours + ' Hours</span> ' + booking_end_date.substring(0, 12) + '' + convert24HourTo12Hour(booking_end_date.substring(12)) + '</p>\
                                                                    <!-- <p style="font-size: 18px;">Booking Status : </p> -->\
                                                                </div>\
                                                            </div>\
                                                        </div>\
                                                        Cleaning Amount:  ₹ '+ value.cleaning_amount + '<br />\
                                                        Total Booking Amount: ₹ '+ value.booking_price + '<br />\
                                                        Paid Amount:  ₹ '+ value.amount_tobe_paid_for_ui + '<br />\
                                                        Remaining Amount:  ₹ '+ value.booking_remaining_amount + '<br />\
                                                        <p style="font-size: 18px; text-align: center;">Booking Status : <b>'+ capitalizeTheFirstLetterSOfEachWordWithSeperatorUnderScore(value.booking_status) + '</b></p>\
                                                        <br /><b>Booking Add-Ons:</b><hr />'+ bookingAddOnsHTML + '\
                                                    </div>\
                                                    <br /><br />\
                                                    <div style="text-align: right; '+showCancelButton+'">\
                                                        Actions: <select id="change_status1_'+ value.booking_id + '" style="width: 150px; height: 30px; display:none;" >\
                                                            <option value="select">Select Status</option>\
                                                            <option value="canceled">Cancel Booking</option>\
                                                        </select><img alt="Cancel Booking" title="Cancel Booking" src="images/cancel_button.webp" id="change_status_' + value.booking_id + '"  style="height: 20px; width: 20px; cursor:pointer;" onClick="showBookingReasonBox(' + value.booking_id + ');"/><br />\
                                                        <div id="status_changes_div_'+ value.booking_id + '" style="padding: 10px 0 0 10px; display:none;">\
                                                            <textarea id="reason_'+ value.booking_id + '" cols="30" rows="3" placeholder="Enter Reason"></textarea><br />\
                                                            <span style="color: red; display:none;" id="status_error_'+ value.booking_id + '">Please Enter Reason.</span>\
                                                            <input type="button" name="select_status" value="Save" onClick="submitReasonWithStatus('+ value.booking_id + ', \'canceled\');"/>\
                                                        </div>\
                                                    </div>\
                                                </div>\
                                            </div>\
                                    </div>\
                                </div>';
                    });

                    $('#farmhouse_status_items').html(farmhouse_status_items);
                } else {
                    $('#farmhouse_status_items').html("<span style='text-align: center; font-size: 15px;color: red; font-weight: bold;'>NO DATA FOUND</span>");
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

function showBookingReasonBox(bookingId) {
    console.log(bookingId);
    var changeStatusSelectbox = $('#change_status_' + bookingId).val();
    $('#reason_' + bookingId).val('');
    console.log(changeStatusSelectbox);
    if (changeStatusSelectbox != 'select') {
        $('#status_changes_div_' + bookingId).show();
    } else {
        $('#status_changes_div_' + bookingId).hide();
    }
}

function submitReasonWithStatus(bookingId, bookingStatus) {
    var changeStatusSelectbox = bookingStatus; //$('#change_status_' + bookingId).val();
    var reasonTextboxContent = $('#reason_' + bookingId).val();
    if (reasonTextboxContent == '') {
        $('#status_error_' + bookingId).show();
    } else {
        $('#status_error_' + bookingId).hide();
        var userPhone = $.trim(window.localStorage.getItem("tboo_user_phone"));
        var userAuthorization = window.localStorage.getItem('tboo_' + userPhone + "_token");
        var userRoleId = window.localStorage.getItem('tboo_' + userPhone + "_roleid");
        var userDetails = window.localStorage.getItem('tboo_' + userPhone + "_details");
        var parseDetails = JSON.parse(userDetails);
        var appUserId = parseDetails['id'];

        $.ajax({
            headers: {
                Accept: "application/json",
                Authorization: userAuthorization
            },
            type: "PUT",
            dataType: 'json',
            crossDomain: true,
            contentType: 'application/json',
            url: APP_URL + '/admin/update-booking-status?booking_id=' + bookingId + "&booking_status=" + changeStatusSelectbox + "&reason=" + reasonTextboxContent,
            data: {},
            success: function (response) {
                $('#reason_' + bookingId).val('');
                $('#status_changes_div_1638' + bookingId).hide();
                swal({
                    title: "Booking Status Updated Successfully",
                    text: "",
                    timer: 2000,
                    type: "success",
                    showConfirmButton: false
                });
                getBookingsByStatus(defaultCityInRegion);
                return false;
            }
        });
    }
}
/* End of FarmHouse Status Screens */

function getAllPropertyDetailsById(propertyId) {
    console.log(propertyId);
    console.log(atob(propertyId));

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
        url: APP_URL + '/admin/property-details?property_id=' + atob(propertyId),
        data: {},
        success: function (response) {
            if (response.status == "success") {
                console.log(response.results);
                var loginNotUploadedHTML = '';

                $('#farm_house_name').html(capitalizeTheFirstLetterSOfEachWordWithSeperatorUnderScore(response.results.property_data.property_name));
                $('#property_square_yards').html(response.results.property_data.property_square_yards);
                $('#farmhouse_location').html(response.results.property_data.geo_location + "<br /> Phone: " + response.results.property_data.owner_number);
                $('#partner_number').html(response.results.property_data.owner_number);
                $('#alternate_number').html(response.results.property_data.property_alternate_number);
                $('#watchman_number').html(response.results.property_data.property_watch_man_number);
                $('#property_managed_by').html(response.results.property_data.property_managed_by);

                $('#aadhar_front_image').attr('src', response.results.owner_profile[0].aadhar_image_url);
                $('#aadhar_back_image').attr('src', response.results.owner_profile[0].aadhar_back_image_url);
                $('#aadhar_back_image').attr('src', response.results.owner_profile[0].aadhar_back_image_url);
                $('#electricity_bill_image').attr('src', response.results.owner_profile[0].electricity_bill_image);

                if (response.results.all_bookings.length > 0) {
                    console.log(response.results.all_bookings);
                    var property_bookings = '';
                    $.each(response.results.all_bookings, function (bookingKey, bookingValue) {
                        property_bookings = '<tr>\
                                            <td>\
                                            <p>Booking Id: '+ bookingValue.booking_id + '</p>\
                                            <p>Check-In: 11am,24may</p>\
                                            <p>Check-Out: 11am,26may</p>\
                                            <p>Duration: '+ (bookingValue.booking_hours / 24) + ' Days</p>\
                                        </td >\
                                        <td>\
                                            <p>Number : '+ bookingValue.customer_phone + '</p>\
                                        </td>\
                                        <td style="text-align: right;">₹'+ bookingValue.booking_price + '</td>\
                                        <td style="text-align: right;">₹7000</td>\
                                        <td style="text-align: right;">₹3000</td>\
                                    </tr> ';
                    });
                    $('#property_bookings').html(property_bookings);
                }

                if (response.results.property_images.length > 0) {
                    console.log(response.results.property_images);
                    var property_images = '';
                    $.each(response.results.property_images, function (bookingKey, bookingValue) {
                        showImage = (bookingKey == 0) ? 'active' : '';
                        property_images += '<div class="carousel-item ' + showImage + '">\
                                    <img class="img-fluid" src="'+ bookingValue.attribute_value + '" alt="' + capitalizeTheFirstLetterSOfEachWordWithSeperatorUnderScore(bookingValue.attribute_name) + '" >\
                                        <p>'+ capitalizeTheFirstLetterSOfEachWordWithSeperatorUnderScore(bookingValue.attribute_name) + '</p>\
                                </div > ';
                    });
                    $('#property_images').html(property_images);
                }

                if (response.results.amenities.length > 0) {
                    console.log(response.results.amenities);
                    var amenities = '<li><strong>Amenities</strong></li>';
                    $.each(response.results.amenities, function (anenitiesKey, anenitiesValue) {
                        amenities += '<li>' + anenitiesValue.attribute_value + ' ' + capitalizeTheFirstLetterSOfEachWordWithSeperatorUnderScore(anenitiesValue.attribute_name) + '</li>';
                    });
                    $('#amenities').html(amenities);
                }

                if (response.results.games.length > 0) {
                    console.log(response.results.games);
                    var games = '<li><strong>Games</strong></li>';
                    $.each(response.results.games, function (anenitiesKey, anenitiesValue) {
                        games += '<li>' + anenitiesValue.attribute_value + ' ' + capitalizeTheFirstLetterSOfEachWordWithSeperatorUnderScore(anenitiesValue.attribute_name) + '</li>';
                    });
                    $('#games').html(games);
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

function getAllRegionAreas() {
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
        url: APP_URL + '/admin/property-cities',
        data: {},
        success: function (response) {
            console.log(response);

            if (response.status == "success") {
                allGlobalRegions = response.cities;
                var all_regions = '<option value="select">-Select Region-</option>';
                var region_count = 0;
                $.each(allGlobalRegions, function (key, value) {
                    console.log(value);
                    var regionActive = (region_count == 0) ? 'active' : '';
                    all_regions += '<option value="' + value + '">' + capitalizeTheFirstLetterSOfEachWordWithSeperatorUnderScore(value) + '</option>';
                });
                $('#all_regions').html(all_regions);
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

function openImageInSwal(swalTitle, imageURL) {
    swal({
        title: swalTitle,
        html: '<img src="' + imageURL + '" style="width:300px;">',
        showConfirmButton: false
    });
}
function getAllApprovedProperties(propertyId = 0) {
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
        url: APP_URL + '/admin/approved-properties',
        data: {},
        success: function (response) {
            if (response.status == "success") {
                var approvedPropertyHTML = '';
                $.each(response.results, function (key, value) {
                    var selectedValue = '';
                    if ((propertyId > 0) && (value.property_id == propertyId)) {
                        selectedValue = 'selected'
                    }
                    approvedPropertyHTML += '<option value=' + value.property_id + ' ' + selectedValue + '>' + value.property_name + '</option>';
                });
                $('#search_by_farmhouse').html(approvedPropertyHTML);
            }
        },
        error: function (e) {
            console.log(e);
            //redirectToPage('index');
            return false;
        }
    })
}
function searchBySite(buttonClicked = '') {

    var search_by = $('#search_by').val();
    var search_value = '';
    if (search_by == 'property_id') {
        $('#search_value').hide();
        $('#search_by_farmhouse').show();
        getAllApprovedProperties();
        search_value = $('#search_by_farmhouse').val();
    } else {
        $('#search_value').show();
        $('#search_by_farmhouse').hide();
        search_value = $('#search_value').val();
    }

    $('#search_by_site_button').prop('disabled', true);
    if ((search_by != 'search_by') && (buttonClicked == '')) {
        $('#search_by_site_button').prop('disabled', false);
    }

    if (buttonClicked == 'yes') {
        window.localStorage.setItem('search_by', $.trim(search_by));
        window.localStorage.setItem('search_value', $.trim(search_value));
        document.location.href = "search_site.html";
    }
}

function searchOverallBySite() {

    var search_by = $.trim(window.localStorage.getItem("search_by"));
    var search_value = $.trim(window.localStorage.getItem("search_value"));

    $('#search_by').val(search_by);

    if (search_by == 'property_id') {
        $('#search_value').hide();
        $('#search_by_farmhouse').show();
        getAllApprovedProperties(search_value);
    } else {
        $('#search_value').val(search_value);
    }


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
        url: APP_URL + '/admin/search-data?' + search_by + "=" + search_value,
        data: {},
        success: function (response) {
            console.log(response);
            if (response.results.length > 0) {
                $('#region_wise_count').html(response.count);
                var farmhouse_status_items = '';
                $.each(response.results, function (key, value) {

                    var booking_start_date = splitDateTime(value.booking_start_date).slice(0, -3);
                    var booking_end_date = splitDateTime(value.booking_new_extend_end_date).slice(0, -3);
                    var user_alternate_number = ((value.alternate_phone !== null) && (value.alternate_phone !== undefined) && (value.alternate_phone !== 'undefined')) ? value.alternate_phone : 'N/A';

                    var bookingAddOns = '';
                    var bookingAddOnsHTML = '';
                    if (value.booking_addons_json !== '') {

                        bookingAddOns = JSON.parse(value.booking_addons_json);
                        $.each(bookingAddOns, function (addon_name, addon_price) {
                            var personCount = 0;
                            if (addon_price.attribute_name == 'addon_extra_person') {
                                personCount = ' (Count: ' + addon_price.count + ')';
                                bookingAddOnsHTML += capitalizeTheFirstLetterSOfEachWordWithSeperatorUnderScore(addon_price.attribute_name.replace('addon_', '')) + ': ₹ ' + addon_price.attribute_value + personCount + "<br />";
                            } else {
                                bookingAddOnsHTML += capitalizeTheFirstLetterSOfEachWordWithSeperatorUnderScore(addon_price.attribute_name.replace('addon_', '')) + ': ₹ ' + addon_price.attribute_value + "<br />";
                            }
                            //console.log(addon_price.attribute_name.replace('addon_', '') + "===" + addon_price.attribute_value);

                        });
                        bookingAddOnsHTML += '<br /><b>Total AddOns Amount:</b>₹ ' + value.booking_addons_amount;
                    }

                    bookingAddOnsHTML = (bookingAddOnsHTML == '') ? '<font style="color: red;">NO AddOns Added for this Booking</font>' : bookingAddOnsHTML;
                    
                    var showCancelButton = 'display: none;';
                    if ((value.booking_status != 'canceled') && (value.booking_status != 'vacated')) {
                        showCancelButton = 'display: block;';
                    }

                    // href="booking_details.html?booking_id='+ btoa(value.booking_id) + '"
                    farmhouse_status_items += '<div class="col-xl-12">\
                                    <div class="reject-formhouse-1">\
                                            <div class="reject-space">\
                                                <div class="row">\
                                                    <div class="col-xl-2 col-lg-2 col-4">\
                                                        <a href="booking_details.html?booking_id='+ btoa(value.booking_id) + '" target="_blank">\
                                                            <img src="'+ value.farmhouse_front_view + '" alt="image" class="total-img img-fluid">\
                                                        </a>\
                                                    </div>\
                                                    <div class="col-xl-10 col-lg-10 col-8">\
                                                        <a href="booking_details.html?booking_id='+ btoa(value.booking_id) + '" target="_blank">\
                                                            <div class="col-xl-8 col-lg-8 col-12 paddlefttop">\
                                                                <h5><strong>Booking Id: ' + value.booking_id + '</strong></h5>\
                                                                <p>'+ capitalizeTheFirstLetterSOfEachWordWithSeperatorUnderScore(value.property_name) + '</p>\
                                                                <p>'+ value.property_region + '</p>\
                                                                <p>Customer Number : '+ value.customer_user_phone + '</p>\
                                                                <p>Customer Alternate Number : '+ user_alternate_number + '</p>\
                                                                <p>Partner Number : '+ value.property_alternate_number + '</p>\
                                                                <p>Watchman Number : '+ value.property_watch_man_number + '</p>\
                                                            </div>\
                                                            <div class="paddlefttop">\
                                                                <div class="reject-list2">\
                                                                    <p>'+ booking_start_date.substring(0, 12) + '' + convert24HourTo12Hour(booking_start_date.substring(12)) + ' <span class="space-bottom">' + value.booking_hours + ' Hours</span> ' + booking_end_date.substring(0, 12) + '' + convert24HourTo12Hour(booking_end_date.substring(12)) + '</p>\
                                                                    <!-- <p>Assigned To : 987896541226</p>-->\
                                                                </div>\
                                                            </div>\
                                                            Cleaning Amount:  ₹ '+ value.cleaning_amount + '<br />\
                                                            Total Booking Amount: ₹ '+ value.booking_price + '<br />\
                                                            Paid Amount:  ₹ '+ value.amount_tobe_paid_for_ui + '<br />\
                                                            Remaining Amount:  ₹ '+ value.booking_remaining_amount + '<br />\
                                                            <p style="font-size: 18px; text-align: center;">Booking Status : <b>'+ capitalizeTheFirstLetterSOfEachWordWithSeperatorUnderScore(value.booking_status) + '</b></p>\
                                                            <br /><b>Booking Add-Ons:</b><hr />'+ bookingAddOnsHTML + '\
                                                        </a>\
                                                    </div>\
                                                    <br /><br />\
                                                    <div style="text-align: right; '+showCancelButton+'">\
                                                        Actions: <select id="change_status1_'+ value.booking_id + '" style="width: 150px; height: 30px; display:none;" >\
                                                            <option value="select">Select Status</option>\
                                                            <option value="canceled">Cancel Booking</option>\
                                                        </select><img alt="Cancel Booking" title="Cancel Booking" src="images/cancel_button.webp" id="change_status_' + value.booking_id + '" style="height: 20px; width: 20px; cursor:pointer;" onClick="showBookingReasonBox(' + value.booking_id + ');"/><br />\
                                                        <div id="status_changes_div_'+ value.booking_id + '" style="padding: 10px 0 0 10px; display:none;">\
                                                            <textarea id="reason_'+ value.booking_id + '" cols="30" rows="3" placeholder="Enter Reason"></textarea><br />\
                                                            <span style="color: red; display:none;" id="status_error_'+ value.booking_id + '">Please Enter Reason.</span>\
                                                            <input type="button" name="select_status" value="Save" onClick="submitReasonWithStatus('+ value.booking_id + ', \'canceled\');"/>\
                                                        </div>\
                                                    </div>\
                                                </div>\
                                            </div>\
                                    </div>\
                                </div>';
                });

                $('#farmhouse_status_items').html(farmhouse_status_items);
            } else {
                $('#farmhouse_status_items').html("<span style='text-align: center; font-size: 15px;color: red; font-weight: bold;'>NO DATA FOUND</span>");
            }
        },
        error: function (e) {
            console.log(e);
            //redirectToPage('index');
            return false;
        }
    });
}

function searchByFarmHouseName() {
    var keyword = $('#search_value').val().toLowerCase();
    $('#farmhouse_status_items > div').each(function () {
        var text = $(this).text().toLowerCase();
        if (text.indexOf(keyword) > -1) {
            $(this).show();
        } else {
            $(this).hide();
        }
    });
}

function getNotVacatedProperties() {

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
        url: APP_URL + '/admin/not-vacated-properties',
        data: {},
        success: function (response) {

            $('#farmhouse_not_vacated').html('');
            if (response.status == "success") {
                console.log(response.results);
                $('#region_wise_count').html(0);
                if (response.results.length > 0) {
                    $('#region_wise_count').html(response.count);
                    var farmhouse_not_vacated = '';
                    $.each(response.results, function (key, value) {

                        var booking_start_date = splitDateTime(value.booking_start_date).slice(0, -3);
                        var booking_end_date = splitDateTime(value.booking_new_extend_end_date).slice(0, -3);
                        var user_alternate_number = ((value.customer_alternate_phone !== null) && (value.customer_alternate_phone !== undefined) && (value.customer_alternate_phone !== 'undefined')) ? value.customer_alternate_phone : 'N/A';

                        var bookingAddOns = '';
                        var bookingAddOnsHTML = '';
                        if (value.booking_addons_json !== '') {

                            bookingAddOns = JSON.parse(value.booking_addons_json);
                            $.each(bookingAddOns, function (addon_name, addon_price) {
                                var personCount = 0;
                                if (addon_price.attribute_name == 'addon_extra_person') {
                                    personCount = ' (Count: ' + addon_price.count + ')';
                                }
                                //console.log(addon_price.attribute_name.replace('addon_', '') + "===" + addon_price.attribute_value);
                                bookingAddOnsHTML += capitalizeTheFirstLetterSOfEachWordWithSeperatorUnderScore(addon_price.attribute_name.replace('addon_', '')) + ': ₹ ' + addon_price.attribute_value + personCount + "<br />";
                            });
                            bookingAddOnsHTML += '<br /><b>Total AddOns Amount:</b>₹ ' + value.booking_addons_amount;
                        }

                        bookingAddOnsHTML = (bookingAddOnsHTML == '') ? '<font style="color: red;">NO AddOns Added for this Booking</font>' : bookingAddOnsHTML;

                        // href="booking_details.html?booking_id='+ btoa(value.booking_id) + '"
                        farmhouse_not_vacated += '<div class="col-xl-12">\
                                    <div class="reject-formhouse-1">\
                                        <a href="booking_details.html?booking_id='+ btoa(value.booking_id) + '" target="_blank">\
                                            <div class="reject-space">\
                                                <div class="row">\
                                                    <div class="col-xl-2 col-lg-2 col-4">\
                                                        <img src="'+ value.farmhouse_front_view + '" alt="image" class="total-img img-fluid">\
                                                    </div>\
                                                    <div class="col-xl-10 col-lg-10 col-8">\
                                                        <div class="row">\
                                                            <div class="col-xl-8 col-lg-8 col-12 paddlefttop">\
                                                                <h5><strong>Booking Id: ' + value.booking_id + '</strong></h5>\
                                                                <p>'+ capitalizeTheFirstLetterSOfEachWordWithSeperatorUnderScore(value.property_name) + '</p>\
                                                                <p>'+ value.property_region + '</p>\
                                                                <p>Customer Number : '+ value.customer_number + '</p>\
                                                                <p>Customer Alternate Number : '+ user_alternate_number + '</p>\
                                                                <p>Partner Number : '+ value.property_alternate_number + '</p>\
                                                                <p>Watchman Number : '+ value.property_watch_man_number + '</p>\
                                                            </div>\
                                                            <div class="paddlefttop">\
                                                                <div class="reject-list2">\
                                                                    <p>'+ booking_start_date.substring(0, 12) + '' + convert24HourTo12Hour(booking_start_date.substring(12)) + ' <span class="space-bottom">' + value.booking_hours + ' Hours</span> ' + booking_end_date.substring(0, 12) + '' + convert24HourTo12Hour(booking_end_date.substring(12)) + '</p>\
                                                                    <!-- <p style="font-size: 18px;">Booking Status : </p> -->\
                                                                </div>\
                                                            </div>\
                                                        </div>\
                                                        Cleaning Amount:  ₹ '+ value.cleaning_amount + '<br />\
                                                        Total Booking Amount: ₹ '+ value.booking_price + '<br />\
                                                        Paid Amount:  ₹ '+ value.booking_amount_paid + '<br />\
                                                        Remaining Amount:  ₹ '+ value.booking_remaining_amount + '<br />\
                                                        <p style="font-size: 18px; text-align: center;">Booking Status : <b>'+ capitalizeTheFirstLetterSOfEachWordWithSeperatorUnderScore(value.booking_status) + '</b></p>\
                                                        <br /><b>Booking Add-Ons:</b><hr />'+ bookingAddOnsHTML + '\
                                                        <div>\
                                                        </div>\
                                                    </div>\
                                                </div>\
                                            </div>\
                                        </a>\
                                    </div>\
                                </div>';
                    });

                    $('#farmhouse_not_vacated').html(farmhouse_not_vacated);
                } else {
                    $('#farmhouse_not_vacated').html("<span style='text-align: center; font-size: 15px;color: red; font-weight: bold;'>NO DATA FOUND</span>");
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

function getBookingDetailsByBookingId(bookingId) {
    var bookingId = atob(bookingId)
    $('#bkdetails_id').html(bookingId);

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
        url: APP_URL + '/admin/booking-data?booking_id=' + bookingId,
        data: {},
        success: function (response) {
            console.log(response);
            $('#bkdetails_fh_name').html(response.property_details[0].property_name);
            $('#bk_details_fh_location').html(response.property_details[0].geo_location + "<br /> Area Name: " + response.property_details[0].area_name);
            $('#bkdetails_partner_number').html(response.property_details[0].property_alternate_number);
            $('#bkdetails_alternate_number').html(response.property_details[0].property_alternate_number);
            $('#bkdetails_watchman_number').html(response.property_details[0].property_watch_man_number);


            $('#bkdetails_booking_status').html(capitalizeTheFirstLetterSOfEachWordWithSeperatorUnderScore(response.booking_details.booking_status));
            var booking_start_date = splitDateTime(response.booking_details.booking_start_date).slice(0, -3);
            var booking_end_date = splitDateTime(response.booking_details.booking_new_extend_end_date).slice(0, -3);

            $('#bkdetails_fh_booking_start_date').html(booking_start_date.substring(0, 12) + '' + convert24HourTo12Hour(booking_start_date.substring(12)));
            $('#bkdetails_fh_booking_end_date').html(booking_end_date.substring(0, 12) + '' + convert24HourTo12Hour(booking_end_date.substring(12)));

            console.log(response.customer_profile);

            if ($.isEmptyObject(response.customer_profile)) {
                $('#customer_name').html('N/A');
                $('#customer_phone').html('N/A');
                $('#customer_alternate_phone').html('N/A');
                $('#aadhar_number').html('N/A');
                $('#aadhar_api_returned_dob').html('N/A');
                $('#customer_address').html('N/A');

                $('#customer_profile_photo').html("No Profile Photo");
                $('#customer_aadhaar_front').html("No Aadhaar Front");
                $('#customer_aadhaar_back').html("No Aadhaar Back");
            } else {
                //if (response.customer_profile != '') {
                $('#customer_name').html(response.customer_profile.profile_name);
                $('#customer_phone').html(response.customer_phone);
                $('#customer_alternate_phone').html(response.customer_profile.alternate_phone);
                $('#aadhar_number').html(response.customer_profile.aadhar_number);
                $('#aadhar_api_returned_dob').html((!response.customer_profile.aadhar_api_returned_dob) ? 'N/A' : response.customer_profile.aadhar_api_returned_dob);

                var customer_address = '';
                if (!response.customer_profile.adhaar_json_response) {
                    $('#customer_address').html('N/A');
                } else {
                    var customer_address = $.parseJSON(response.customer_profile.adhaar_json_response);
                    $('#customer_address').html(customer_address.address);
                }
                


                // href='" + response.customer_profile.profile_photo_url + "' target='_blank'
                $('#customer_profile_photo').html('<a style="padding: 5px; border-radius: 10px; border: 1px solid blue; cursor:pointer;" onClick="openImageInSwal(\'Profile Photo\', \'' + response.customer_profile.profile_photo_url + '\')"> Profile Photo </a>');
                $('#customer_aadhaar_front').html('<a style="padding: 5px; border-radius: 10px; border: 1px solid blue; cursor:pointer;"  onClick="openImageInSwal(\'Aadhaar Front\', \'' + response.customer_profile.aadhar_image_url + '\')"> Aadhaar Front </a>');
                $('#customer_aadhaar_back').html('<a style="padding: 5px; border-radius: 10px; border: 1px solid blue; cursor:pointer;"  onClick="openImageInSwal(\'Aadhaar Back\', \'' + response.customer_profile.aadhar_back_image_url + '\')"> Aadhaar Back </a>');
            }


            $('#booking_price').html(response.booking_details.booking_price);
            $('#booking_surge_price').html(response.booking_details.booking_surge_price);
            $('#cleaning_amount').html(response.booking_details.cleaning_amount);
            //$('#convenience_fee').html(response.booking_details.convenience_fee);
            $('#modify_booking_fee').html(response.booking_details.modify_booking_fee);
            $('#booking_addons_amount').html(response.booking_details.booking_addons_amount);

            var booking_sum_amount = response.booking_details.booking_price + response.booking_details.booking_surge_price + response.booking_details.cleaning_amount + response.booking_details.modify_booking_fee + response.booking_details.booking_addons_amount;
            $('#booking_sum_amount').html(booking_sum_amount);

            var booking_sum_amount_1 = (booking_sum_amount - response.booking_details.discount_applied - response.booking_details.cashback_used);
            $('#booking_sum_amount_1').html(booking_sum_amount_1);

            var booking_remaining_amount = (booking_sum_amount_1 - response.booking_details.amount_tobe_paid_for_ui);

            $('#booking_remaining_amount').html(booking_remaining_amount);


            $('#offline_amount_paid').html(response.booking_details.offline_amount_paid);
            $('#offline_amount_level').html(capitalizeTheFirstLetterSOfEachWordWithSeperatorUnderScore(response.booking_details.offline_amount_level));
            $('#offline_amount_reason').html(response.booking_details.offline_amount_reason);
            $('#discount_applied').html(response.booking_details.discount_applied);
            $('#cashback_used').html(response.booking_details.cashback_used);
            $('#booking_amount_paid').html(response.booking_details.amount_tobe_paid_for_ui);

            $('#razorpay_order_id').html(response.booking_details.razorpay_order_id);

            if ((response.booking_details.offline_amount_reason !== null) && (response.booking_details.offline_amount_reason !== 'undefined') && (response.booking_details.offline_amount_reason !== undefined)) {
                $('#offline_reason').show();
                $('#offline_amount_reason').html(response.booking_details.offline_amount_reason);
            }

            if (response.booking_details.booking_amount_screenshot_url != '') {

                if (typeof response.booking_details.booking_amount_screenshot_url === "string") {
                    // console.log(JSON.parse(response.booking_details.booking_amount_screenshot_url));
                    // if (typeof JSON.parse(response.booking_details.booking_amount_screenshot_url) == 'object') {
                    //     $.each($.parseJSON(response.booking_details.booking_amount_screenshot_url), function (urlKey, urlValue) {
                    //         console.log(urlValue);
                    //     });
                    // } else {
                    //     $('#offline_amount_image').html('<a style="padding: 5px; border-radius: 10px; border: 1px solid blue; cursor:pointer;" onClick="openImageInSwal(\'Offline Amount\', \'' + response.booking_details.booking_amount_screenshot_url + '\')"> View </a>');
                    // }

                    var screenShotURL = response.booking_details.booking_amount_screenshot_url;
                    var screenShotsArray = [];

                    // If it's a string and looks like JSON, try parsing it
                    if (typeof screenShotURL === 'string') {
                        try {
                            var parsed = JSON.parse(screenShotURL);
                            if (typeof parsed === 'object' && parsed !== null) {
                                screenShotsArray = Object.values(parsed);
                            } else {
                                screenShotsArray = [screenShotURL];
                            }
                        } catch (e) {
                            screenShotsArray = [screenShotURL];
                        }
                    } else if (typeof screenShotURL === 'object' && screenShotURL !== null) {
                        screenShotsArray = Object.values(screenShotURL);
                    }

                    if (screenShotsArray.length > 0) {
                        $.each(screenShotsArray, function (key, value) {
                            $('#offline_amount_image').append('<a style="padding: 5px; border-radius: 10px; border: 1px solid blue; cursor:pointer;" onClick="openImageInSwal(\'Payment Amount\', \'' + value + '\')"> View </a>&nbsp;');
                        })
                    }
                }
            }

            // json validations if null
            if (response.booking_details.guest_adhaar_details === null || response.booking_details.guest_adhaar_details === '' || (typeof response.booking_details.guest_adhaar_details === 'object' && Object.keys(response.booking_details.guest_adhaar_details).length === 0) || (Array.isArray(response.booking_details.guest_adhaar_details) && response.booking_details.guest_adhaar_details.length === 0)) {
                $('#booking_guest_aadhaars').html('<span style="color: red; font-size: 15px; font-weight: bold; margin: 10px;">Customer did not Uploaded Guest Aadhars</span>');
            } else {
                var guestAadhaarDetails = $.parseJSON(response.booking_details.guest_adhaar_details);
                var guestAadhaarHTML = '';
                if (guestAadhaarDetails.length > 0) {
                    $.each(guestAadhaarDetails, function (key, value) {
                        guestAadhaarHTML += '<div class="col-lg-3">\
                                            <div class="row">\
                                                <div class="col-lg-12 col-sm-12 col-xs-12">\
                                                    <div class="house-details" style="padding: 10px; font-size: 13px;">\
                                                        Name: '+ value.aadhar_api_returned_name + '<br />\
                                                        DOB: '+ value.aadhar_api_returned_dob + '<br />\
                                                        Aadhaar Number: '+ value.aadhar_number + '<br />\
                                                        Address: '+ value.address + '<br />\
                                                        Profile Photo: <a style="padding: 5px; border-radius: 10px; border: 1px solid blue;" onClick="openImageInSwal(\'Guest Aadhar Image\', \'' + value.aadhar_image_url + '\')">View</a>\
                                                    </div>\
                                                </div>\
                                            </div>\
                                        </div>';
                    });
                } else {
                    guestAadhaarHTML = '<span style="color: red; font-size: 15px; font-weight: bold; margin: 10px;">Owner did not Uploaded Guest Aadhars</span>';
                }
                $('#booking_guest_aadhaars').html(guestAadhaarHTML);
            }

            if (response.extensions.length > 0) {
                var extensionsHTML = '';
                $.each(response.extensions, function (key, value) {
                    var booking_extend_start_date = splitDateTime(value.extension_start_date).slice(0, -3);
                    var booking_extend_end_date = splitDateTime(value.extension_end_date).slice(0, -3);

                    console.log(key + "===" + value.extended_by)
                    extensionsHTML += '<tr>\
                                            <td>'+ (key + 1) + '</td>\
                                            <td>'+ booking_extend_start_date.substring(0, 12) + '' + convert24HourTo12Hour(booking_extend_start_date.substring(12)) + '</td>\
                                            <td>'+ booking_extend_end_date.substring(0, 12) + '' + convert24HourTo12Hour(booking_extend_end_date.substring(12)) + '</td>\
                                            <td>'+ value.extension_hours + '</td>\
                                            <td>₹ '+ value.extension_total_amount + '</td>\
                                            <td>₹ ' + value.extension_owner_price + '</td>\
                                            <td><b>'+ capitalizeTheFirstLetterSOfEachWordWithSeperatorUnderScore(value.extension_status) + '<b></td>\
                                        </tr>'
                });
                $('#extension_details').html(extensionsHTML);
            } else {
                extensionsHTML = "<tr style='text-align:center;'><td colspan='7'>No Extensions Found</td></tr>";
                $('#extension_details').html(extensionsHTML);
            }

            if ($.isEmptyObject(response.booking_details.booking_addons_json)) {
                $('#booking_addons').html('<font style="color: red;">NO AddOns Added for this Booking</font>');
            } else {
                //if (response.booking_details.booking_addons_json != "") {
                var bookingAddOns = JSON.parse(response.booking_details.booking_addons_json);
                if (bookingAddOns.length > 0) {
                    var bookingAddOnsHTML = '';
                    $.each(bookingAddOns, function (addon_name, addon_price) {
                        var personCount = 0;
                        if (addon_price.attribute_name == 'addon_extra_person') {
                            personCount = ' (Count: ' + addon_price.count + ')';
                            bookingAddOnsHTML += "<tr><td>" + capitalizeTheFirstLetterSOfEachWordWithSeperatorUnderScore(addon_price.attribute_name.replace('addon_', '')) + '</td><td> ₹ ' + addon_price.attribute_value + personCount + "</td></tr>";
                        } else {
                            bookingAddOnsHTML += "<tr><td>" + capitalizeTheFirstLetterSOfEachWordWithSeperatorUnderScore(addon_price.attribute_name.replace('addon_', '')) + '</td><td> ₹ ' + addon_price.attribute_value + "</td></tr>";
                        }
                    });
                    $('#booking_addons').html(bookingAddOnsHTML);
                    console.log(bookingAddOnsHTML);
                }
            }
            getBookingDetailsActivities(bookingId);
        },
        error: function (e) {
            console.log(e);
            //redirectToPage('index');
            return false;
        }
    });
}

function getBookingDetailsActivities(bookingId) {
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
        url: APP_URL + '/admin/booking-activities?booking_id=' + bookingId,
        data: {},
        success: function (response) {
            if (response.status == "success") {
                var bookingActivitiesHTML = '';
                $.each(response.results, function (key, value) {
                    bookingActivitiesHTML += '<p>' + value.activity_description + '</p><br /><span style="text-align: right;">Activity From: ' + capitalizeTheFirstLetterSOfEachWordWithSeperatorUnderScore(value.activity_from) + '</span><hr/>';
                });
                $('#bkdetails_booking_activities').html(bookingActivitiesHTML);
            }
        },
        error: function (e) {
            console.log(e);
            //redirectToPage('index');
            return false;
        }
    })
}

function openImageInSwal(swalTitle, imageURL) {
    swal({
        title: swalTitle,
        html: '<img src="' + imageURL + '" style="width:300px; background-image:url(' + imageURL + '); background-attachment:fixed; background-repeat: no-repeat; background-size: cover;" loading="lazy">',
        showConfirmButton: false
    });
}

/* Influencers Script*/
function addNewInfluencer() {
     var influencer_name = $('#influencer_name').val();
     var influencer_code = $('#influencer_code').val();
     var influencer_start_date = $('#influencer_start_date').val();
     var influencer_end_date = $('#influencer_end_date').val();
     var influencer_amount = $('#influencer_amount').val();

     if ((influencer_name == '') || (influencer_code == '') || (influencer_start_date == '') || (influencer_end_date == '') || (influencer_amount == '') || (influencer_amount == 0)) {
            swal({
                title: "All Fields are Mandatory",
                text: "",
                timer: 2000,
                type: "error",
                showConfirmButton: false
            });
     } else {
        console.log("in else");
        addSubmitNewInfluencer();
        setTimeout(function() {
            viewAllInfluencers();
        }, 500);
     }
}

function addSubmitNewInfluencer(addNew = 0) {

    var userPhone = $.trim(window.localStorage.getItem("tboo_user_phone"));
    var userAuthorization = window.localStorage.getItem('tboo_' + userPhone + "_token");
    var userDetails = window.localStorage.getItem('tboo_' + userPhone + "_details");
    var parseDetails = JSON.parse(userDetails);

    var influencer_name = $('#influencer_name').val();
    var influencer_code = $('#influencer_code').val();
    var coupon_start_date = $('#influencer_start_date').val()+" 00:00:00";
    var coupon_end_date = $('#influencer_end_date').val()+" 23:59:59";
    var coupon_amount = $('#influencer_amount').val();

    var userDetails = window.localStorage.getItem(userPhone + "_details");
    var parseDetails = JSON.parse(userDetails);

    var postMethod = 'POST';
    var successMessage = 'Added'
    var methodName = 'influencer-details';

    if ((influencer_name != '') && (influencer_code != '') && (coupon_start_date != '') && (coupon_end_date != '') && (coupon_amount != '')) {
        
        var jsonPostData = JSON.stringify({ 'influencer_name': influencer_name.trim(), 'influencer_code': influencer_code.trim(), 'coupon_start_date': coupon_start_date.trim(), 'coupon_end_date': coupon_end_date.trim(), 'coupon_amount': coupon_amount.trim(), 'app_user_id': parseDetails["id"] });

        if (addNew > 0) {
            postMethod = 'PUT';
            successMessage = 'Updated'
            methodName = 'update-influencer-details';
            jsonPostData = JSON.stringify({ 'influencer_id': addNew, 'influencer_name': influencer_name.trim(), 'influencer_code': influencer_code.trim(), 'coupon_start_date': coupon_start_date.trim(), 'coupon_end_date': coupon_end_date.trim(), 'coupon_amount': coupon_amount.trim(), 'app_user_id': parseDetails["id"] });
        }

        $.ajax({
            headers: {
                Accept: "application/json",
                Authorization: userAuthorization
            },
            type: postMethod,
            dataType: 'json',
            crossDomain: true,
            contentType: 'application/json',
            url: APP_URL + '/admin/' + methodName,
            data: jsonPostData,
            success: function (response) {
                if (response.status == "success") {
                    swal({
                        title: successMessage + " Influencer Successfully!",
                        text: "",
                        timer: 2000,
                        type: "success",
                        showConfirmButton: false
                    });
                    setTimeout(function() {
                        viewAllInfluencers();
                    }, 500);
                }
            },
            error: function (e) {
            }
        });
    }
}

function deleteInfluencer(influencerId) {
    
    var userPhone = $.trim(window.localStorage.getItem("tboo_user_phone"));
    var userAuthorization = window.localStorage.getItem('tboo_' + userPhone + "_token");
    var userDetails = window.localStorage.getItem('tboo_' + userPhone + "_details");
    var parseDetails = JSON.parse(userDetails);

    $.ajax({
        headers: {
            Accept: "application/json",
            Authorization: userAuthorization
        },
        type: 'DELETE',
        dataType: 'json',
        crossDomain: true,
        contentType: 'application/json',
        url: APP_URL + '/admin/influencer-data?app_user_id='+parseDetails["id"]+'&influencer_id='+influencerId,
        data: '',
        success: function (response) {
            if (response.status == "success") {
                swal({
                    title: "Influencer Deleted Successfully!",
                    text: "",
                    timer: 2000,
                    type: "success",
                    showConfirmButton: false
                });
            }
            setTimeout(function() {
                viewAllInfluencers();
            }, 500);
        },
        error: function (e) {
        }
    });
}

function viewAllInfluencers() {

    var userPhone = $.trim(window.localStorage.getItem("tboo_user_phone"));
    var userAuthorization = window.localStorage.getItem('tboo_' + userPhone + "_token");
    var userDetails = window.localStorage.getItem('tboo_' + userPhone + "_details");
    var parseDetails = JSON.parse(userDetails);

    $.ajax({
        headers: {
            Accept: "application/json",
            Authorization: userAuthorization
        },
        type: 'GET',
        dataType: 'json',
        crossDomain: true,
        contentType: 'application/json',
        url: APP_URL + '/admin/influencer-details',
        data: '',
        success: function (response) {

            var influencer_html_confirmed = '';
            if (response.status == "success") {
                console.log(response.results.length);
                if (response.results.length > 0) {
                    $.each(response.results, function (key, value) {

                        var editParams = 'editNewInfluencer(\'' + value.id + '\', \'' + value.influencer_name + '\', \'' + value.influencer_code + '\', \'' + value.coupon_start_date.substring(0, 10) + '\', \'' + value.coupon_end_date.substring(0, 10) + '\', \'' + value.coupon_amount + '\')'

                        var influencer_start_date = splitDateTime(value.coupon_start_date).slice(0, -3);
                        var influencer_end_date = splitDateTime(value.coupon_end_date).slice(0, -3);
                        influencer_html_confirmed += '<tr id="influencer_id_tr_' + value.id + '">\
                                            <td>'+ (key + 1) + '</td>\
                                            <td>'+ value.influencer_name + '</td>\
                                            <td>'+ value.influencer_code + '</td>\
                                            <td>'+ influencer_start_date.substring(0, 12) + ' ' + convert24HourTo12Hour(influencer_start_date.substring(12)) + '</td>\
                                            <td> '+ influencer_end_date.substring(0, 12) + ' ' + convert24HourTo12Hour(influencer_end_date.substring(12)) + '</td>\
                                            <td>₹ '+ value.coupon_amount + '</td>\
                                            <td><a style="cursor: pointer;" onClick="'+editParams+'" >Edit</a> &nbsp;&nbsp;<a style="cursor: pointer;" onClick="deleteInfluencer('+value.id+')">Delete</a>\
                                            </td >\
                                        </tr > ';
                    });
                } else {
                    influencer_html_confirmed = '<tr><td colspan="7">No Data Found</td></tr>'
                }
                
                $('#this_influencer_list').html(influencer_html_confirmed)
            }
        },
        error: function (e) {
        }
    });
}

function editNewInfluencer(influencer_id, influencer_name, influencer_code, influencer_start_date, influencer_end_date, influencer_amount) {
    $('#influencer_name').val(influencer_name).prop('disabled', true);
    $('#influencer_code').val(influencer_code).prop('disabled', true);;
    $('#influencer_start_date').val(influencer_start_date);
    $('#influencer_end_date').val(influencer_end_date);
    $('#influencer_amount').val(influencer_amount);
    $('#add_new_influencer').attr("onclick","addSubmitNewInfluencer("+influencer_id+")");
    $('html, body').animate({ scrollTop: 0 }, 'slow');
}
/* End of Influencers Script*/


