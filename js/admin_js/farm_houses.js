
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
    var loginUserRole = window.localStorage.getItem('tboo_' + userPhone + "_role");

    createLeftmenu();
    $('#' + filenameWithoutExtension).attr('style', 'background-color: #070fff;--bs-sidebar-dark-menu-item-active-color: #ffffff;');

    var currentPage = window.location.pathname.split("/").pop();
    $('#side-menu a').each(function () {
        var href = $(this).attr('href');

        if (href === currentPage) {
            $(this).addClass('active');

            // Add classes to parent <li> and submenu <ul> to expand
            $(this).closest('li').addClass('mm-active');
            $(this).parents('ul').addClass('mm-show');
            $(this).parents('li').addClass('mm-active');

            // Optional: also highlight .has-arrow if needed
            $(this).parents('li').children('a.has-arrow').addClass('mm-active');
        }
    });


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
    } else if ((filenameWithoutExtension == 'unpaid_bookings')) {
        setTimeout(function () {
            getUnPaidBookings();
        }, 200)
    } else if (filenameWithoutExtension == 'booking_details') {
        var searchParams = new URLSearchParams(window.location.search);
        var booking_id = searchParams.get('booking_id');
        getBookingDetailsByBookingId(booking_id);
    } else if (filenameWithoutExtension == 'blocked_more_than_day') {
        //getAllRegions();
        //getAllRegionAreas();
        setTimeout(function () {
            getBookingsBlockedProperties();
        }, 200);
    } else if (filenameWithoutExtension == 'add-influencer') {
        $('#datatable_info').hide();
        $('#datatable_length').hide();
        viewAllInfluencers();
    } else if (filenameWithoutExtension == 'influencer_analytics') {
        $('#datatable_info').hide();
        $('#datatable_length').hide();
        getInfluencersAnalytics();
    } else if (filenameWithoutExtension == 'pending_passbooks') {
        getOwnerPendingPassbooks();
    } else if (filenameWithoutExtension == 'add_customer_points') {
         loadPointsHistoryTable()
        // $('#datatable_info').hide();
        // $('#datatable_length').hide();
        // viewAllInfluencers();
    } else if (filenameWithoutExtension == 'search_customer_points') {
        // $('#datatable_info').hide();
        // $('#datatable_length').hide();
        // viewAllInfluencers();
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

/* Owner Bank Details Approvals or Rejections */

var angle = 0;
function rotateImage(divId) {
    angle += 90; // Increment the angle by 90 degrees each time
    $("#imgdiv_" + divId).css({
        'transform': 'rotate(' + angle + 'deg)'
    });
}

function editBankDetails(bankProofId, showDivToggle) {
    console.log("asdfasdf");
    if (showDivToggle == 1) {
        $('#bank_account_name_' + bankProofId).prop("disabled", false);
        //$('#bank_name_' + bankProofId).prop("disabled", false);
        $('#bank_account_number_' + bankProofId).prop("disabled", false);
        $('#bank_ifsc_code_' + bankProofId).prop("disabled", false);
        $('#show_buttons_' + bankProofId).show();
    } else {
        $('#bank_account_name_' + bankProofId).prop("disabled", true);
        //$('#bank_name_' + bankProofId).prop("disabled", true);
        $('#bank_account_number_' + bankProofId).prop("disabled", true);
        $('#bank_ifsc_code_' + bankProofId).prop("disabled", true);
        $('#show_buttons_' + bankProofId).hide();
    }
}

function getOwnerPendingPassbooks() {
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
        url: APP_URL + '/admin/pending-bank-details?limit=1',
        data: {},
        success: function (response) {
            console.log(response);
            var search_results = '';
            console.log(response.results);
            if ((typeof response.results !== 'undefined') && (response.results.length > 0)) {
                $.each(response.results, function (key, value) {

                    search_results += '<tr><td>\
                        <a style="text-align:right; font-weight:bold; cursor: pointer;" onClick="rotateImage(' + value.id + ')">Click to Rotate</a><br /><br />\
                        <div style="width: auto; height: auto; overflow: hidden; vertical-align: top;">\
                            <img id="imgdiv_' + value.id + '" src="' + value.passbook_image_url.replace('https://s3.ap-south-2.amazonaws.com/ld-prod-image-urls3', 'https://d10uth61hedy2t.cloudfront.net') + '" alt="Image" style="object-fit: cover; width: 80%; height: auto; transition: transform 1s ease-in-out;">\
                        </div>';
                    search_results += '<div style="width: 30%; background-color: #fdfdfd;" class="scrolling-text">\
                                    <div class="form-container">\
                                        <div style="color: blue; background-color: #f3f8b4;">\
                                            <label for="name">Property Name: <span id="property_name">'+ value.property_name + '</span></label>\
                                            <label for="name">Owner Number: <span id="owner_number">'+ value.owner_phone + '</span></label>\
                                        </div>\
                        <div>\
                            <a style="cursor: pointer; padding:5px; background-color: #147da0; color: #fff; font-size: 15px;" onClick="editBankDetails('+ value.id + ', 1)">Edit Bank Details</a>\
                        </div>\
                        <div>\
                            <label for="name">Account Name: </label>\
                            <input disabled type="text" maxlength="20" class="form-control input-sm" id="bank_account_name_'+ value.id + '" value="' + value.bank_account_name + '">\
                        </div>\
                        <div>\
                            <label for="phone">Account Number:</label>\
                            <input disabled type="text" class="form-control input-sm" id="bank_account_number_' + value.id + '" value="' + value.bank_account_number + '">\
                        </div>\
                        <div>\
                            <label for="message">IFSC Code:</label>\
                            <input disabled type="text" class="form-control input-sm" id="bank_ifsc_code_' + value.id + '" value="' + capitalizeTheFirstLetterSOfEachWordWithSeperatorUnderScore(value.bank_ifsc_code) + '">\
                        </div>\
                        <div id="show_buttons_'+ value.id + '" style="display:none;"><a style="cursor: pointer; padding:5px; background-color: #01bb14; color: #fff; font-size: 15px;" onClick="updateBankDetails(' + value.id + ', ' + value.app_user_id + ', ' + value.property_id + ')">Save</a>&nbsp;<a style="cursor: pointer; padding:5px; background-color: #ff0300; color: #fff; font-size: 15px;" onClick="editBankDetails(' + value.id + ', 0)">Cancel</a></div>\
                        <div id="show_bank_error_'+ value.id + '" style="display:none;font-weight:bold;">Please Fill all Details</div><br />\
                        <div class="col-md-12" style="display:block; margin: 10px; text-align:right;" id="showApprovalButtons_'+ value.id + '"><button type="button" class="btn btn-success btn-ms")" onClick="updateBankStatemenProofs(' + value.id + ', \'approved\')">Approve</button> &nbsp;&nbsp; <button type="button" class="btn btn-danger btn-ms")" onClick="updateBankStatemenProofs(' + value.id + ', \'rejected\')">Reject</button></div>\
                                    </div>\
                                </td>';
                    search_results += '</td>';

                    search_results += '</tr> ';
                });
                $('#this_bank_details_approval').html(search_results);
            } else {
                $('#this_bank_details_approval').html('<tr style="text-align: center; font-weight: bold;"><td>No Owners Passbooks for Approval</td></tr>');
            }
        }
    });
}

function updateBankDetails(bankProofId, appUserId, propertyId) {

    var userPhone = $.trim(window.localStorage.getItem("tboo_user_phone"));
    var userAuthorization = window.localStorage.getItem('tboo_' + userPhone + "_token");
    var userDetails = window.localStorage.getItem('tboo_' + userPhone + "_details");
    var parseDetails = JSON.parse(userDetails);

    var bankAccountName = $('#bank_account_name_' + bankProofId).val().trim();
    //var bankName = $('#bank_name_' + bankProofId).val().trim();
    var bankAccountNumber = $('#bank_account_number_' + bankProofId).val().trim();
    var bankIFSCCode = $('#bank_ifsc_code_' + bankProofId).val().trim();
    $('#show_bank_error_' + bankProofId).hide();
    if ((bankAccountName == '') || (bankAccountNumber == '') || (bankIFSCCode == '')) {
        $('#show_bank_error_' + bankProofId).show();
    } else {
        jsonPostData = JSON.stringify({ 'id': bankProofId, 'app_user_id': appUserId, 'bank_name': 'Not Provided', 'bank_account_name': bankAccountName, 'bank_account_number': bankAccountNumber, 'bank_ifsc_code': bankIFSCCode, 'property_id': propertyId });
        $.ajax({
            headers: {
                Accept: "application/json",
                Authorization: userAuthorization
            },
            type: "PUT",
            dataType: 'json',
            crossDomain: true,
            contentType: 'application/json',
            url: APP_URL + '/admin/update-bank-details',
            data: jsonPostData,
            success: function (response) {
                if (response.status == "success") {
                    getPendingOwnerPassbooks();
                    swal({
                        title: "Bank Details Saved Successfully!",
                        text: "",
                        timer: 2000,
                        type: "success",
                        showConfirmButton: false
                    });
                    editBankDetails(bankProofId, 0);
                }
            },
            error: function (e) {
            }
        });
    }
}

function updateBankStatemenProofs(proofId, proofStatus) {

    var userPhone = $.trim(window.localStorage.getItem("tboo_user_phone"));
    var userAuthorization = window.localStorage.getItem('tboo_' + userPhone + "_token");
    var userDetails = window.localStorage.getItem('tboo_' + userPhone + "_details");
    var parseDetails = JSON.parse(userDetails);

    var jsonPostData = '';
    jsonPostData = JSON.stringify({ data: { 'bank_details_id': proofId, 'passbook_image_status': proofStatus } });
    $.ajax({
        headers: {
            Accept: "application/json",
            Authorization: userAuthorization
        },
        type: "PUT",
        dataType: 'json',
        crossDomain: true,
        contentType: 'application/json',
        url: APP_URL + '/admin/update-bank-details-status?bank_details_id=' + proofId + "&passbook_image_status=" + proofStatus,
        data: {},
        success: function (response) {
            if (response.status == "success") {
                $('#bank_proofs_tr_' + proofId).hide();
                getOwnerPendingPassbooks();
                swal({
                    title: "Status Updated Successfully!",
                    text: "",
                    timer: 2000,
                    type: "success",
                    showConfirmButton: false
                });
            }
        },
        error: function (e) {
        }
    });
}
/* End of Owner Bank Details Approvals or Rejections */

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
                              <div class="col-lg-12"> '+ capitalizeTheFirstLetterSOfEachWordWithSeperatorUnderScore(value.property_name) + ' (Dozzy - ' + value.property_id + ')</div>\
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
        success: function (response) {
            $('#pending_appovals_div_' + divIdKey).html('');

            if (response.status == "success") {

                var property_sq_yrds = ((response.results.property_data.property_square_yards !== null) && (response.results.property_data.property_square_yards !== undefined) && (response.results.property_data.property_square_yards !== 'undefined')) ? response.results.property_data.property_square_yards : '<span style="color: red !important;">N/A</span>';
                var property_managed_by = response.results.property_managed_by;
                var property_assigned_to_review = (property_managed_by > 0) ? response.results.approval_team_user_phone : '<span style="color: red !important;">Not assigned to approval team</span>';
                var property_location = ((response.results.property_data.geo_location !== null) && (response.results.property_data.geo_location !== undefined) && (response.results.property_data.geo_location !== 'undefined')) ? response.results.property_data.geo_location : '<span style="color: red !important;">No location provided</span>';

                var propertyDetailsHTML = `
                <div class="accordion-body text-muted btf-16">

                    <!-- Row 1: Carousel + Owner Profile + Location + Proofs -->
                    <div class="row mb-3">
                        <!-- Carousel (with original wrapper & structure restored) -->
                        <div class="col-lg-3">
                            <div class="pending-i">
                                <div id="pending_approals_carousel_controls_${divIdKey}" class="carousel" data-bs-ride="carousel">
                                    <div class="carousel-inner" role="listbox" style="padding:0px;" id="property_images_${divIdKey}">
                                    </div>
                                    <a class="carousel-control-prev" href="#pending_approals_carousel_controls_${divIdKey}" role="button" data-bs-slide="prev">
                                        <span class="carousel-control-prev-icon" aria-hidden="true"></span>
                                        <span class="sr-only">Previous</span>
                                    </a>
                                    <a class="carousel-control-next" href="#pending_approals_carousel_controls_${divIdKey}" role="button" data-bs-slide="next">
                                        <span class="carousel-control-next-icon" aria-hidden="true"></span>
                                        <span class="sr-only">Next</span>
                                    </a>
                                </div>
                            </div>
                        </div>

                        <!-- Owner Profile -->
                        <div class="col-lg-3">
                            <div class="house-details">
                                <h6 class="img-heading">Owner Profile</h6>
                                <p class="image-title mr5">Partner Number : ${response.results.property_data.owner_number}</p>
                                <p class="image-title mr5">Alternative Number : ${response.results.property_data.property_alternate_number}</p>
                                <p class="image-title mr5">Watchman Number : ${response.results.property_data.property_watch_man_number}</p>
                            </div>
                        </div>

                        <!-- Farmhouse Location -->
                        <div class="col-lg-3">
                            <div class="house-details">
                                <h6 class="img-heading">Farmhouse Location</h6>
                                <p class="house-address">${property_location}</p>
                            </div>
                        </div>

                        <!-- View Proofs (with area size) -->
                        <div class="col-lg-3">
                            <div class="house-details">
                                <h6 class="img-heading">View Proofs</h6>
                                <a href="javascript:void(0)" data-bs-toggle="modal" data-bs-target=".bs-example-modal-sm">
                                    <div class="row mr7">
                                        <div class="col-lg-11 col-sm-11 col-11 padd6">
                                            <span class="image-title">Click to View</span>
                                        </div>
                                        <div class="col-lg-1 col-sm-1 col-1 padd6">
                                            <span class="ion ion-ios-arrow-forward rt"></span>
                                        </div>
                                    </div>
                                </a>
                                <div class="mt-2">
                                    <span class="image-title">Farmhouse Sq. Yards: ${property_sq_yrds}</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    <!-- Row 2: Approved By + Video Link -->
                    <div class="row mb-3">
                        <div class="col-lg-6">
                            <div class="house-details">
                                <h6 class="img-heading">Approved By</h6>
                                <div class="row">
                                    <div class="col-lg-10 col-sm-10 col-10">
                                        <div class="row" style="padding:7px 2px;">
                                            <div class="col-lg-12 col-sm-12 col-12">
                                                <div class="image-title before-view"><strong>${property_assigned_to_review}</strong></div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div class="col-lg-6">
                            <div style="padding:10px" class="house-details">
                                <h6 class="img-heading"> Youtube Video Link</h6>
                                <input type="text" id="youtube_video_url_${propertyId}" placeholder="Enter Video Link" style="width: 100%; border: 1px solid #ccc; border-radius: 4px; resize: vertical; height: 30px;" />
                            </div>
                            <div style="padding:10px" class="house-details">
                                <h6 class="img-heading">Instagram Video Link</h6>
                                <input type="text" id="insta_video_url_${propertyId}" placeholder="Enter Insta Video Link" style="width: 100%; border: 1px solid #ccc; border-radius: 4px; resize: vertical; height: 30px;" />
                            </div>
                        </div>
                        <div  class="col-lg-6">
                            
                        </div>
                    </div>

                    <!-- Row 3: Amenities, Add-Ons, Customer Prices, Owner Prices -->
                    <div class="row mb-3">
                        <!-- Amenities -->
                        <div class="col-lg-3">
                            <div class="house-details" style="height:270px; overflow-x:hidden; overflow-y:auto; text-align:justify;">
                                <h6 class="img-heading">Amenities</h6>
                                <div class="row">
                                    <div class="col-6">
                                        <ul class="house-list" id="amenities_list_${divIdKey}"></ul>
                                    </div>
                                    <div class="col-6">
                                        <ul class="house-list" id="games_list_${divIdKey}"></ul>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <!-- Add-Ons -->
                        <div class="col-lg-3">
                            <div class="house-details" style="height:270px; overflow-x:hidden; overflow-y:auto; text-align:justify;">
                                <h6 class="img-heading">Add-Ons</h6>
                                <table class="house-list" id="addons_list_${divIdKey}">
                                    <tr><td style="font-size:12px; padding: 5px;">Kitchen:</td><td><input type="text" class="form-control" maxlength="5" value="0" id="addon_Kitchen_${propertyId}"/></td></tr>
                                    <tr><td style="font-size:12px; padding: 5px;">BBQ:</td><td><input type="text" class="form-control" maxlength="5" value="0" id="addon_BBQ_${propertyId}"/></td></tr>
                                    <tr><td style="font-size:12px; padding: 5px;">Bon-Fire:</td><td><input type="text" class="form-control" maxlength="5" value="0" id="addon_Bonfire_${propertyId}"/></td></tr>
                                    <tr><td style="font-size:12px; padding: 5px;">Kayaking:</td><td><input type="text" class="form-control" maxlength="5" value="0" id="addon_Kayaking_${propertyId}"/></td></tr>
                                    <tr><td style="font-size:12px; padding: 5px;">Bi-Cycle:</td><td><input type="text" class="form-control" maxlength="5" value="0" id="addon_Bicycle_${propertyId}"/></td></tr>
                                    <tr><td style="font-size:12px; padding: 5px;">Extra Person:</td><td><input type="text" class="form-control" maxlength="5" value="0" id="addon_extra_person_${propertyId}"/></td></tr>
                                </table>
                            </div>
                        </div>

                        <!-- Customer Prices -->
                        <div class="col-lg-3">
                            <div class="house-details" style="height:270px; overflow-x:hidden; overflow-y:auto; text-align:justify;">
                                <h6 class="img-heading">Customer Prices</h6>
                                <div class="house-details">
                                    <div style="display: flex; padding: 5px; align-items: center; margin-bottom: 5px; gap: 5px;">
                                        <input type="text" id="weekday_prices_${propertyId}" value="0"  class="form-control" maxlength="5" style="width: 25%;" />
                                        <span class="owner-details" style="text-align: left; font-size: 11px;">for Weekday</span>
                                        <input type="text" id="weekend_prices_${propertyId}" value="0"  class="form-control" maxlength="5" style="width: 25%;" />
                                        <span class="owner-details" style="text-align: left; font-size: 11px;">for Weekend</span>
                                    </div>
                                    <div style="display: flex; padding: 5px; align-items: center; margin-bottom: 5px; gap: 5px;">
                                        <input type="text" id="customer_morning_prices_${propertyId}" value="0"  class="form-control" maxlength="5"  style="width: 25%;" />
                                        <span class="owner-details" style="text-align: left; font-size: 11px;">for Morning</span>
                                        <input type="text" id="customer_night_prices_${propertyId}" value="0"  class="form-control" maxlength="5" style="width: 25%;" />
                                        <span class="owner-details" style="text-align: left; font-size: 11px;">for Night</span>
                                    </div>
                                    <div style="display: flex; padding: 5px; align-items: center; margin-bottom: 5px; gap: 5px;">
                                        <input type="text" id="customer_weekend_night_prices_${propertyId}" value="0"  class="form-control" maxlength="5" style="width: 25%;" />
                                        <span class="owner-details" style="text-align: left; font-size: 11px;">Weekend Night</span>
                                        <input type="text" id="weekend_midday_price_${propertyId}" value="0"  class="form-control" maxlength="5" style="width: 25%;" />
                                        <span class="owner-details" style="text-align: left; font-size: 11px;">Weekend Mid Day <br />(3pm to 1pm)</span>
                                    </div>
                                    <div style="display: flex; padding: 5px; align-items: center; margin-bottom: 5px; gap: 5px;">
                                        <input type="text" id="weekday_midday_price_${propertyId}" value="0"  class="form-control" maxlength="5" style="width: 25%;" />
                                        <span class="owner-details" style="text-align: left; font-size: 11px;">Weekday Mid Day <br />(3pm to 1pm)</span>
                                        <input type="text" id="weekday_evening_price_${propertyId}" value="0"  class="form-control" maxlength="5" style="width: 25%;" />
                                        <span class="owner-details" style="text-align: left; font-size: 11px;">Weekend Evening<br />(6pm to 4pm)</span>
                                    </div>
                                    <br />
                                </div>
                            </div>
                        </div>

                        <!-- Owner Prices -->
                        <div class="col-lg-3">
                            <div class="house-details" style="height:270px; overflow-x:hidden; overflow-y:auto; text-align:justify;">
                                <h6 class="img-heading">Owner Prices</h6>
                                <div class="house-details">
                                    <div style="display: flex; padding: 5px; align-items: center; margin-bottom: 5px; gap: 5px;">
                                        <input type="text" id="owner_fullday_prices_${propertyId}" value="0"  class="form-control" maxlength="5" style="width: 25%;" />
                                        <span class="owner-details" style="text-align: left; font-size: 11px;">for Weekday</span>
                                        <input type="text" id="owner_weekend_prices_${propertyId}" value="0"  class="form-control" maxlength="5" style="width: 25%;" />
                                        <span class="owner-details" style="text-align: left; font-size: 11px;">for Weekend</span>
                                    </div>
                                    <div style="display: flex; padding: 5px; align-items: center; margin-bottom: 5px; gap: 5px;">
                                        <input type="text" id="owner_morning_prices_${propertyId}" value="0"  class="form-control" maxlength="5" style="width: 25%;" />
                                        <span class="owner-details" style="text-align: left; font-size: 11px;">for Morning</span>
                                        <input type="text" id="owner_night_prices_${propertyId}" value="0"  class="form-control" maxlength="5" style="width: 25%;" />
                                        <span class="owner-details" style="text-align: left; font-size: 11px;">for Night</span>
                                    </div>
                                    <div style="display: flex; padding: 5px; align-items: center; margin-bottom: 5px; gap: 5px;">
                                        <input type="text" id="owner_weekend_night_prices_${propertyId}" value="0"  class="form-control" maxlength="5" style="width: 25%;" />
                                        <span class="owner-details" style="text-align: left; font-size: 11px;">Weekend Night</span>
                                        <input type="text" id="owner_weekend_midday_price_${propertyId}" value="0"  class="form-control" maxlength="5" style="width: 25%;" />
                                        <span class="owner-details" style="text-align: left; font-size: 11px;">Weekend Mid Day <br />(3pm to 1pm)</span>
                                    </div>
                                    <div style="display: flex; padding: 5px; align-items: center; margin-bottom: 5px; gap: 5px;">
                                        <input type="text" id="owner_weekday_midday_price_${propertyId}" value="0"  class="form-control" maxlength="5" style="width: 25%;" />
                                        <span class="owner-details" style="text-align: left; font-size: 11px;">Weekday Mid Day <br />(3pm to 1pm)</span>
                                        <input type="text" id="owner_weekday_evening_price_${propertyId}" value="0"  class="form-control" maxlength="5" style="width: 25%;" />
                                        <span class="owner-details" style="text-align: left; font-size: 11px;">Weekend Evening <br />(6pm to 4pm)</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <!-- Row 4: Action Buttons -->
                    <div class="row">
                        <div class="col text-end" style="display: flex; justify-content: flex-end; gap: 10px;">
                            <button class="btn btn-link" 
                                    style="background-color:#fff; color:#333; width: 180px;" 
                                    onClick="openPopupForNotes(${propertyId}, 'rejected')">
                                Reject
                            </button>
                            <button class="btn btn-info bt-color" 
                                    style="color:#fff; width: 180px;" 
                                    onClick="changePropertyStatus(${propertyId}, 'approved')">
                                Approve
                            </button>
                        </div>
                            <span id="prices_empty_${propertyId}" style="color:red; font-weight:bold; font-size:12px; text-align:center; display:none;">Customer Prices Cant be Empty</span>
                            <span id="owner_prices_empty_${propertyId}" style="color:red; font-weight:bold; font-size:12px; text-align:center; display:none;">Owner Prices Cant be Empty</span>
                    </div>
                </div>
                `;

                /* Append owner proofs modal (restored) */
                if (response.results.owner_profile && response.results.owner_profile.length > 0) {
                    var electricity_bill = ((response.results.owner_profile[0].electricity_bill_image !== null) && (response.results.owner_profile[0].electricity_bill_image !== undefined) && (response.results.owner_profile[0].electricity_bill_image !== 'undefined')) ? '<img src="' + response.results.owner_profile[0].electricity_bill_image + '" class="img-fluid">' : 'No Electricity Bill Uploaded';

                    var aadhar_back_image_url = ((response.results.owner_profile[0].aadhar_back_image_url !== null) && (response.results.owner_profile[0].aadhar_back_image_url !== undefined) && (response.results.owner_profile[0].aadhar_back_image_url !== 'undefined')) ? '<img src="' + response.results.owner_profile[0].aadhar_back_image_url + '" class="img-fluid">' : 'No Aadhar Image Uploaded';

                    propertyDetailsHTML += `
                    <div class="modal fade bs-example-modal-sm" tabindex="-1" aria-labelledby="mySmallModalLabel" aria-hidden="true" style="display: none;">
                        <div class="modal-dialog modal-sm">
                            <div class="modal-content">
                                <div class="modal-header">
                                    <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                                </div>
                                <div class="modal-body">
                                    <div class="container">
                                        <div class="row">
                                            <div class="col-lg-12 col-12">
                                                <div class="proof-view-1">
                                                    <h4>Current Bill</h4>
                                                    ${electricity_bill}
                                                </div>
                                            </div>
                                            <div class="col-lg-12 col-12" style="margin:20px 0px;">
                                                <div class="proof-view-1">
                                                    <h4>Aadhaar Card</h4>
                                                    ${aadhar_back_image_url}
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>`;
                }

                $('#pending_appovals_div_' + divIdKey).html(propertyDetailsHTML);

                setTimeout(function () {
                    /* PROPERTY IMAGES */
                    if (response.results.property_images && response.results.property_images.length > 0) {
                        buildPropertyImagesHTML(response.results.property_images, divIdKey);
                    } else {
                        $('#property_images_' + divIdKey).html('<span style="display:block; margin-left:auto; margin-right:auto; width:60%; color:#ff0000; font-weight:bold;">No Images Uploaded</span>');
                    }

                    /* AMENITIES */
                    if (response.results.amenities && response.results.amenities.length > 0) {
                        buildAmenitiesHTML(response.results.amenities, divIdKey);
                    }

                    /* GAMES */
                    if (response.results.games && response.results.games.length > 0) {
                        buildGamesHTML(response.results.games, divIdKey);
                    }
                }, 500);
            }
        },
        error: function (e) {
            console.log(e);
            return false;
        }
    });
}

function getUsersByRoleId(roleId) {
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
        url: APP_URL + '/admin/users-by-role?role_id=' + parseInt(roleId),
        success: function (response) {
            console.log(response);
            if (response.status == "success") {
                var membersByRoleHTML = '<select>';
                if (response.results.length > 0) {
                    $.each(response.results, function (key, value) {
                        membersByRoleHTML += '<option value="' + value.app_user_id + '">' + value.user_phone + '</option>';
                    });
                    membersByRoleHTML += '</select>';
                }
                return membersByRoleHTML;
            }
        },
        error: function (e) {
            console.log(e);
            //redirectToPage('index');
            return false;
        }
    });
}

function getPropertyDetailsByIdForApproval_working(propertyId, divIdKey) {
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
                                            <tr><td style="font-size: 12px;">Kitchen: </td><td><input type="text" class="form-control" maxlength="5" value="0" id="addon_Kitchen_'+ propertyId + '"/></td></tr>\
                                            <tr><td style="font-size: 12px;">BBQ: </td><td><input type="text" class="form-control"  maxlength="5" value="0" id="addon_BBQ_'+ propertyId + '" /></td></tr>\
                                            <tr><td style="font-size: 12px;">Bon-Fire: </td><td><input type="text" class="form-control"  maxlength="5" value="0" id="addon_Bonfire_'+ propertyId + '" /></td></tr>\
                                            <tr><td style="font-size: 12px;">Kayaking: </td><td><input type="text" class="form-control"  maxlength="5" value="0" id="addon_Kayaking_'+ propertyId + '" /></td></tr>\
                                            <tr><td style="font-size: 12px;">Bi-Cycle: </td><td><input type="text" class="form-control"  maxlength="5" value="0" id="addon_Bicycle_'+ propertyId + '" /></td></tr>\
                                            <tr><td style="font-size: 12px;">Extra Person: </td><td><input type="text" class="form-control"  maxlength="5" value="0" id="addon_extra_person_'+ propertyId + '" /></td></tr>\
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
                                            <div class="col-lg-12 col-sm-12 col-12">\
                                                <div class="image-title before-view"><strong>'+ property_assigned_to_review + '</strong></div>\
                                            </div>\
                                        </div>\
                                    </div>\
                                </div>\
                            </div>\
                        </div>\
                    </div>\
                    <div class="row">\
                        <div class="col-lg-12 col-sm-12 col-12">\
                            <h6 class="img-heading">Video Link: </h6>\
                        </div>\
                    </div>\
                    <div class="row">\
                        <div class="col-lg-12 col-sm-12 col-12">\
                            <input type="text" id="property_video_url_'+ propertyId + '" placeholder="Enter Video Link" style="width: 100%; border: 1px solid #ccc; border-radius: 4px; resize: vertical; height: 40px;" />\
                        </div>\
                    </div>\
                    <div class="row">\
                        <div class="col-lg-12 col-sm-12 col-12">\
                            <input type="text" id="insta_video_url_'+ propertyId + '" placeholder="Enter Insta Video Link" style="width: 100%; border: 1px solid #ccc; border-radius: 4px; resize: vertical; height: 40px;" />\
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
                                <input type="text" id="weekday_prices_'+ propertyId + '" value="0" style="width: 50%; border: 1px solid #ccc; border-radius: 4px; resize: vertical; height: 40px;" />\
                                <span class="owner-details" style="font-size: 14px;">/Mon-Fri</span>\
                            </div>\
                        </div>\
                        <div class="col-lg-6 col-sm-6 col-xs-12 mrb">\
                            <div class="house-details pad11">\
                                <input type="text" id="weekend_prices_'+ propertyId + '" value="0" style="width: 50%; border: 1px solid #ccc; border-radius: 4px; resize: vertical; height: 40px;" />\
                                <span class="owner-details" style="font-size: 14px;">/Sat-Sun</span>\
                            </div>\
                        </div>\
                    </div>\
                    <div class="row">\
                        <div class="col-lg-6 col-sm-6 col-xs-12 mrb">\
                            <div class="house-details pad11">\
                                <input type="text" id="customer_morning_prices_'+ propertyId + '" value="0" style="width: 50%; border: 1px solid #ccc; border-radius: 4px; resize: vertical; height: 40px;" />\
                                <span class="owner-details" style="font-size: 14px;">Morning</span>\
                            </div>\
                        </div>\
                        <div class="col-lg-6 col-sm-6 col-xs-12 mrb">\
                            <div class="house-details pad11">\
                                <input type="text" id="customer_night_prices_'+ propertyId + '" value="0" style="width: 50%; border: 1px solid #ccc; border-radius: 4px; resize: vertical; height: 40px;" />\
                                <span class="owner-details" style="font-size: 14px;">Night</span>\
                            </div>\
                        </div>\
                        <div class="col-lg-6 col-sm-6 col-xs-12 mrb">\
                            <div class="house-details pad11">\
                                <input type="text" id="customer_weekend_night_prices_'+ propertyId + '" value="0" style="width: 50%; border: 1px solid #ccc; border-radius: 4px; resize: vertical; height: 40px;" />\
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
                                <input type="text" id="owner_fullday_prices_'+ propertyId + '" value="0" style="width: 50%; border: 1px solid #ccc; border-radius: 4px; resize: vertical; height: 40px;" />\
                                <span class="owner-details" style="font-size: 14px;">/Mon-Fri</span>\
                            </div>\
                        </div>\
                        <div class="col-lg-6 col-sm-6 col-xs-12 mrb">\
                            <div class="house-details pad11">\
                                <input type="text" id="owner_weekend_prices_'+ propertyId + '" value="0" style="width: 50%; border: 1px solid #ccc; border-radius: 4px; resize: vertical; height: 40px;" />\
                                <span class="owner-details" style="font-size: 14px;">/Sat-Sun</span>\
                            </div>\
                        </div>\
                    </div>\
                    <div class="row">\
                        <div class="col-lg-6 col-sm-6 col-xs-12 mrb">\
                            <div class="house-details pad11">\
                                <input type="text" id="owner_morning_prices_'+ propertyId + '" value="0" style="width: 50%; border: 1px solid #ccc; border-radius: 4px; resize: vertical; height: 40px;" />\
                                <span class="owner-details" style="font-size: 14px;">Morning</span>\
                            </div>\
                        </div>\
                        <div class="col-lg-6 col-sm-6 col-xs-12 mrb">\
                            <div class="house-details pad11">\
                                <input type="text" id="owner_night_prices_'+ propertyId + '" value="0" style="width: 50%; border: 1px solid #ccc; border-radius: 4px; resize: vertical; height: 40px;" />\
                                <span class="owner-details" style="font-size: 14px;">Night</span>\
                            </div>\
                        </div>\
                        <div class="col-lg-6 col-sm-6 col-xs-12 mrb">\
                            <div class="house-details pad11">\
                                <input type="text" id="owner_weekend_night_prices_'+ propertyId + '" value="0" style="width: 50%; border: 1px solid #ccc; border-radius: 4px; resize: vertical; height: 40px;" />\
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

function updatePropertyAddons(propertyId) {

    var userPhone = $.trim(window.localStorage.getItem("tboo_user_phone"));
    var userAuthorization = window.localStorage.getItem('tboo_' + userPhone + "_token");
    var userRoleId = window.localStorage.getItem('tboo_' + userPhone + "_roleid");
    var userDetails = window.localStorage.getItem('tboo_' + userPhone + "_details");
    var parseDetails = JSON.parse(userDetails);
    var appUserId = parseDetails['id'];

    let addonData = $('[id^="property_aminities_"]').filter(function () {
        return this.id.endsWith('_' + propertyId);
    }).map(function () {
        let fullId = this.id;

        // Clean ID
        let cleanedId = fullId
            .replace(/^property_aminities_/, '')
            .replace(`_${propertyId}`, '');

        // Skip unwanted keys
        if (cleanedId.trim() === 'save_prices') {
            return null;
        }

        let value = $('#' + fullId).val();

        return {
            attribute_name: cleanedId,
            attribute_value: value
        };
    }).get().filter(item => item !== null);

    // console.log(addonData);
    // console.log(JSON.stringify({ 'property_id': propertyId, 'addon_attributes': addonData }));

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
        data: JSON.stringify({ 'property_id': propertyId, 'addon_attributes': addonData }),
        success: function (response) {
            if (response.status == "success") {
                swal({
                    title: "Addons Updated Successfully",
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
    var weekend_midday_price = $('#weekend_midday_price_' + property_id).val();
    var weekday_midday_price = $('#weekday_midday_price_' + property_id).val();
    var weekday_evening_price = $('#weekday_evening_price_' + property_id).val();


    var owner_weekday_prices = $('#owner_fullday_prices_' + property_id).val();
    var owner_weekend_prices = $('#owner_weekend_prices_' + property_id).val();
    var owner_morning_prices = $('#owner_morning_prices_' + property_id).val();
    var owner_night_prices = $('#owner_night_prices_' + property_id).val();
    var owner_weekend_night_price = $('#owner_weekend_night_prices_' + property_id).val();
    var owner_weekend_midday_price = $('#owner_weekend_midday_price_' + property_id).val();
    var owner_weekday_midday_price = $('#owner_weekday_midday_price_' + property_id).val();
    var owner_weekday_evening_price = $('#owner_weekday_evening_price_' + property_id).val();

    var property_video_url = $('#property_video_url_' + property_id).val();
    var youtube_video_url = $('#youtube_video_url_' + property_id).val();
    var insta_video_url = $('#insta_video_url_' + property_id).val();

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

            var addons = [
                { 'property_id': property_id, 'attribute_name': 'addon_Kitchen', 'attribute_value': $('#addon_Kitchen_' + property_id).val() },
                { 'property_id': property_id, 'attribute_name': 'addon_BBQ', 'attribute_value': $('#addon_BBQ_' + property_id).val() },
                { 'property_id': property_id, 'attribute_name': 'addon_Bonfire', 'attribute_value': $('#addon_Bonfire_' + property_id).val() },
                { 'property_id': property_id, 'attribute_name': 'addon_Kayaking', 'attribute_value': $('#addon_Kayaking_' + property_id).val() },
                { 'property_id': property_id, 'attribute_name': 'addon_Bicycle', 'attribute_value': $('#addon_Bicycle_' + property_id).val() },
                { 'property_id': property_id, 'attribute_name': 'addon_extra_person', 'attribute_value': $('#addon_extra_person_' + property_id).val() }
            ];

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
                data: JSON.stringify({ 'property_id': property_id, 'status': property_status, 'property_price': weekday_prices, 'property_weekend_price': weekend_prices, 'customer_morning_prices': customer_morning_prices, 'customer_night_prices': customer_night_prices, 'property_weekend_night_price': customer_weekend_night_prices, 'owner_weekday_prices': owner_weekday_prices, 'owner_weekend_prices': owner_weekend_prices, 'owner_morning_prices': owner_morning_prices, 'owner_night_prices': owner_night_prices, 'owner_weekend_night_price': owner_weekend_night_price, 'addons': addons, 'video_link': "", 'insta_video_link': insta_video_url, 'youtube_video_link': youtube_video_url, 'weekend_midday_price': weekend_midday_price, 'weekday_midday_price': weekday_midday_price, 'weekday_evening_price': weekday_evening_price, 'owner_weekend_midday_price': owner_weekend_midday_price, 'owner_weekday_midday_price': owner_weekday_midday_price, 'owner_weekday_evening_price': owner_weekday_evening_price }),
                success: function (response) {
                    if (response.status == "success") {
                        swal({
                            title: "Property Approved Successfully",
                            text: "",
                            timer: 2000,
                            type: "success",
                            showConfirmButton: false
                        });
                        //$('#full_accordian_' + property_id).hide();
                        var loginUserRole = window.localStorage.getItem('tboo_' + userPhone + "_role");
                        console.log(loginUserRole);
                        if (loginUserRole == 'Approval Team') {
                            assignPendingFarmHouses();
                        } else {
                            getAllPendingFarmHouses();
                        }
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
        return false;
    } else if ((owner_weekday_prices == '') || (owner_weekday_prices == 0) || (owner_weekend_prices == '') || (owner_weekend_prices == 0) || (owner_morning_prices == '') || (owner_morning_prices == 0) || (owner_night_prices == '') || (owner_night_prices == 0)) {
        $('#prices_empty_' + property_id).hide();
        $('#owner_prices_empty_' + property_id).show();
        return false;
    } else {
        $('#prices_empty_' + property_id).hide();
        $('#owner_prices_empty_' + property_id).hide();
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
                        // addon_Kitchen_, addon_BBQ_1762, addon_Bonfire_1762, addon_Kayaking_1762, addon_Bicycle_1762, addon_extra_person_1762
                        var addons = [
                            { 'property_id': property_id, 'attribute_name': 'addon_Kitchen', 'attribute_value': $('#addon_Kitchen_' + property_id).val() },
                            { 'property_id': property_id, 'attribute_name': 'addon_BBQ', 'attribute_value': $('#addon_BBQ_' + property_id).val() },
                            { 'property_id': property_id, 'attribute_name': 'addon_Bonfire', 'attribute_value': $('#addon_Bonfire_' + property_id).val() },
                            { 'property_id': property_id, 'attribute_name': 'addon_Kayaking', 'attribute_value': $('#addon_Kayaking_' + property_id).val() },
                            { 'property_id': property_id, 'attribute_name': 'addon_Bicycle', 'attribute_value': $('#addon_Bicycle_' + property_id).val() },
                            { 'property_id': property_id, 'attribute_name': 'addon_extra_person', 'attribute_value': $('#addon_extra_person_' + property_id).val() }
                        ];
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
                            //data: JSON.stringify({ 'property_id': property_id, 'status': property_status, 'property_rejected_reason': reject_reason, 'property_price': weekday_prices, 'property_weekend_price': weekend_prices, 'customer_morning_prices': customer_morning_prices, 'customer_night_prices': customer_night_prices, 'owner_weekday_prices': owner_weekday_prices, 'owner_weekend_prices': owner_weekend_prices, 'owner_morning_prices': owner_morning_prices, 'owner_night_prices': owner_night_prices }),
                            data: JSON.stringify({ 'property_id': property_id, 'status': property_status, 'property_price': weekday_prices, 'property_weekend_price': weekend_prices, 'customer_morning_prices': customer_morning_prices, 'customer_night_prices': customer_night_prices, 'property_weekend_night_price': customer_weekend_night_prices, 'owner_weekday_prices': owner_weekday_prices, 'owner_weekend_prices': owner_weekend_prices, 'owner_morning_prices': owner_morning_prices, 'owner_night_prices': owner_night_prices, 'owner_weekend_night_price': owner_weekend_night_price, 'property_rejected_reason': reject_reason, 'addons': addons }),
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

function assignPendingDocumentsToApprovalTeam_old() {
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
                    $('#customer_aadhaar_number').html(response.customer_profile.aadhar_number);
                    $('#customer_alt_phone').html(response.customer_profile.alternate_phone);

                    if (response.booking_details && Object.keys(response.booking_details).length > 0) {
                        var booking_start_date = splitDateTime(response.booking_details.booking_start_date).slice(0, -3);
                        var booking_end_date = splitDateTime(response.booking_details.booking_new_extend_end_date).slice(0, -3);

                        $('#booking_id').html(response.booking_details.id);
                        $('#property_name').html(capitalizeTheFirstLetterSOfEachWordWithSeperatorUnderScore(response.booking_details.property_name) + ' (Dozzy - ' + response.booking_details.property_id + ')');
                        $('#booking_start_date').html(booking_start_date.substring(0, 12) + '' + convert24HourTo12Hour(booking_start_date.substring(12)));
                        $('#booking_end_date').html(booking_end_date.substring(0, 12) + '' + convert24HourTo12Hour(booking_end_date.substring(12)));
                    }


                    /** Customer DOB  */
                    if ((response.customer_profile.user_dob !== null) && (response.customer_profile.user_dob !== undefined) && (response.customer_profile.user_dob !== 'undefined')) {

                        pendingApprovalsHTML += '<div class="column" style="border: 1px solid black; border-radius: 5px; margin: 2px;">\
                                                <div style="font-weight: bold; font-size: 16px;">Customer Date of Birth <br />\
                                                <p>Status: <span id="img_user_dob_status">' + capitalizeTheFirstLetterOfEachWord(response.customer_profile.user_dob_status.replace(/_/g, ' ')) + '</span></p>\
                                                </div><hr />\
                                                <div>\
                                                <a style="height:auto; max-height:450px; max-width: 450px; width: auto; display: block; margin-left: auto; margin-right: auto; cursor:pointer;" >\
                                                    <img src="https://admin.dozzy.com/images/dob_icon.jpg" alt="Snow" style="width:40%;"><br /><br />\
                                                    <h2 style="color: #0030ff;"><p style="border: 2px solid #0030ff; border-radius: 10px;">'+ response.customer_profile.user_dob + '</p></h2>\
                                                </div>\
                                                <div class="approval_btns">\
                                                    <button style="background-color: #008000; color: #ffffff;" id="approve_aadharfront_' + response.customer_profile.app_user_id + '" onClick="updateBookingProfileStatus(\'approved\', \'' + response.customer_profile.app_user_id + '\', \'user_dob_status\', \'img_user_dob_status\')">Approve</button> &nbsp; \
                                                    <button style="background-color: #f30d0d; color: #ffffff;" id="reject_aadharfront_' + response.customer_profile.app_user_id + '" onClick="updateBookingProfileStatus(\'rejected\', \'' + response.customer_profile.app_user_id + '\', \'user_dob_status\', \'img_user_dob_status\')">Reject</button> \
                                                </div>\
                                            </div>';
                    } else {
                        pendingApprovalsHTML += '<div class="column" style="border: 1px solid black; border-radius: 5px; margin: 2px;">\
                                                <div style="font-weight: bold; font-size: 16px;">Customer Date of Birth <br />\
                                                <p style="color: red;">Status: NOT PROVIDED</p>\
                                                </div><hr />\
                                                <img src="https://admin.dozzy.com/images/dob_icon.jpg" alt="Snow" style="width:40%"><br /><br />\
                                                <h2 style="color: red;>NOT PROVIDED</h2>\
                                            </div>';
                    }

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

                    if ((response.guest_users_profile !== null) && (response.guest_users_profile !== undefined) && (response.guest_users_profile !== 'undefined') && (booking_aadhars_count == 0)) {
                        var showGuestAadharApprovalButton = '';
                        var showGuestAadharRejectButton = '';

                        var bookingIdForGuestApprovals = response.booking_details.id;

                        var parseJSONGuestAdhaarDetails = response.guest_users_profile;
                        console.log(parseJSONGuestAdhaarDetails);

                        $.each(response.guest_users_profile, function (thisKey, thisValue) {
                            console.log(thisValue.app_user_id);
                            console.log(thisValue.guest_aadhar_back_url);
                            // aadharApprovalsHTML = '<div class="column" style="border: 1px solid black; border-radius: 5px; margin: 2px; text-align: left;">';
                            // aadharApprovalsHTML += '<div><b>Guest Name: </b>' + thisValue.guest_name + '</div><br />';
                            // aadharApprovalsHTML += '<div><b>Aadhar Number: </b>' + thisValue.guest_aadhar_number + '</div><br />';
                            // aadharApprovalsHTML += '</div>';
                            aadharApprovalsHTML += '<div class="column" style="border: 1px solid black; border-radius: 5px; margin: 2px; text-align: center;">';
                            aadharApprovalsHTML += '<div><b>Guest Name_: </b>' + thisValue.guest_name + '<br />';
                            aadharApprovalsHTML += '<b>Aadhar Number: </b>' + thisValue.guest_aadhar_number + ' ('+ thisValue.guest_aadhar_front_url_status+ ' )' +'</div><br />';
                            aadharApprovalsHTML += '<div class="" >\
                                <a style="height:auto; max-height:450px; max-width: 450px; width: auto; display: block; margin-left: auto; margin-right: auto; cursor:pointer;" class="myImgModal"  onClick="openImageInSwal(\'Guest Adhaar Front Image\', \'' + thisValue.guest_aadhar_front_url + '\');" >\
                                <img src="'+ thisValue.guest_aadhar_front_url.replace('https://s3.ap-south-2.amazonaws.com/ld-prod-image-urls3', 'https://d10uth61hedy2t.cloudfront.net') + '" alt="Snow" style="width:50%;"></a>\
                                <div class="approval_btns">\
                                    <button style="background-color: #008000; color: #ffffff; '+ showGuestAadharApprovalButton + '" id="approve_button_0" onClick="updateBookingAadhaarAttributeStatus(\'approved\', ' + thisValue.app_user_id + ', \'guest_aadhar_front_url_status\', ' + thisValue.id + ')">Approve</button> &nbsp; \
                                    <button style="background-color: #f30d0d; color: #ffffff; '+ showGuestAadharRejectButton + '" id="reject_button_0" onClick="updateBookingAadhaarAttributeStatus(\'rejected\', ' + thisValue.app_user_id + ', \'guest_aadhar_front_url_status\', ' + thisValue.id + ')">Reject</button> \
                                </div>\
                                </div>\
                            </div>';
                            aadharApprovalsHTML += '<div class="column" style="border: 1px solid black; border-radius: 5px; margin: 2px; text-align: center;">';
                            aadharApprovalsHTML += '<div><b>Guest Name: </b>' + thisValue.guest_name + '<br />';
                            aadharApprovalsHTML += '<b>Aadhar Number: </b>' + thisValue.guest_aadhar_number + ' ('+ thisValue.guest_aadhar_back_url_status+ ' )' + ' </div><br />';
                            aadharApprovalsHTML += '<div class="" >\
                                <a style="height:auto; max-height:450px; max-width: 450px; width: auto; display: block; margin-left: auto; margin-right: auto; cursor:pointer;" class="myImgModal"  onClick="openImageInSwal(\'Guest Adhaar Back Image\', \'' + thisValue.guest_aadhar_back_url + '\');" >\
                                <img src="'+ thisValue.guest_aadhar_back_url.replace('https://s3.ap-south-2.amazonaws.com/ld-prod-image-urls3', 'https://d10uth61hedy2t.cloudfront.net') + '" alt="Snow" style="width:50%;"></a>\
                                <div class="approval_btns">\
                                    <button style="background-color: #008000; color: #ffffff; '+ showGuestAadharApprovalButton + '" id="approve_button_0" onClick="updateBookingAadhaarAttributeStatus(\'approved\', ' + thisValue.app_user_id + ', \'guest_aadhar_back_url_status\', ' + thisValue.id + ')">Approve</button> &nbsp; \
                                    <button style="background-color: #f30d0d; color: #ffffff; '+ showGuestAadharRejectButton + '" id="reject_button_0" onClick="updateBookingAadhaarAttributeStatus(\'rejected\', ' + thisValue.app_user_id + ', \'guest_aadhar_back_url_status\', ' + thisValue.id + ')">Reject</button> \
                                </div>\
                                </div>\
                            </div>';
                        });
                        $('#all_other_aadhar_details').html(aadharApprovalsHTML);
                    }


                    //$('#all_other_aadhar_details').html(aadharApprovalsHTML);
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
    assignPendingDocumentsToApprovalTeam()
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

function updateBookingAadhaarAttributeStatus(columnStatus, appUserId, columnName, columnId) {
    var userPhone = $.trim(window.localStorage.getItem("tboo_user_phone"));
    var userAuthorization = window.localStorage.getItem('tboo_' + userPhone + "_token");
    var userDetails = window.localStorage.getItem('tboo_' + userPhone + "_details");
    var parseDetails = JSON.parse(userDetails);

    var postJSON = JSON.stringify({ "row_id": columnId, "app_user_id": appUserId, "col_name": columnName, "col_value": columnStatus });

    $.ajax({
        headers: {
            Accept: "application/json",
            Authorization: userAuthorization
        },
        type: "PUT",
        dataType: 'json',
        crossDomain: true,
        contentType: 'application/json',
        url: APP_URL + '/admin/update-guest-profile',
        data: postJSON,
        success: function (response) {
            swal({
                title: "Guest Aadhaar Updated Successfully",
                text: "",
                timer: 2000,
                type: "success",
                showConfirmButton: false
            });
            return false;
        }
        
    });
 assignPendingDocumentsToApprovalTeam()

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

function getBookingsBlockedProperties() {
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
        //url: APP_URL + '/admin/' + propertyType + '?location=' + region,
        url: APP_URL + '/admin/blocked-properties',
        data: {},
        success: function (response) {
            console.log(response);
            $('#farmhouse_status_items').html('');
            if (response.status == "success") {
                console.log(response.results);
                $('#region_wise_count').html(0);
                if (response.results.length > 0) {
                    $('#region_wise_count').html(response.results.length);
                    console.log("adsfasdfasfd");
                    var farmhouse_status_items = '';
                    $.each(response.results, function (key, value) {

                        var booking_start_date = '';
                        var booking_end_date = '';

                        var property_managed_by_number = ((value[".property_managed_by"] !== null) && (value[".property_managed_by"] !== undefined) && (value[".property_managed_by"] !== 'undefined')) ? value[".property_managed_by"] : 'N/A';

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
                                                                <p><b>'+ capitalizeTheFirstLetterSOfEachWordWithSeperatorUnderScore(value.property_name) + ' (Dozzy - ' + value.id + ')</b></p>\
                                                                <p><b>'+ value.property_region + '</b></p>\
                                                                <p><b>Partner Number: </b>'+ value.owner_phone + '</p>\
                                                                <p><b>Alternate Number: </b>'+ value.property_alternate_number + '</p>\
                                                                <p><b>Watchman Number: </b>'+ value.property_watch_man_number + '</p>\
                                                                <p><b>Manager Number: </b>'+ property_managed_by_number + '</p>\
                                                                <p><b>Farmhouse Location: </b><br />'+ value.geo_location + '&nbsp;&nbsp;<button style="border: 1px solid red; border-radius: 10px; padding: 2px; width: 100px;" onClick="openPropertyLocationInMap(' + value.geo_latitude + ', ' + value.geo_longitude + ')">View Map</button></p>\
                                                            </div>\
                                                            <div class="col-xl-3 col-lg-3 col-12 paddlefttop">\
                                                                <div class="reject-list2">\
                                                                    <p><strong>Weekday Price : '+ value.property_price + '</strong></p>\
                                                                    <p><strong>Weekend Price : '+ value.property_weekend_price + '</strong></p>\
                                                                </div>\
                                                            </div>';

                        var offlineHoursHTML = '';
                        if (((value.property_offline_timings !== null) && (value.property_offline_timings !== undefined) && (value.property_offline_timings !== 'undefined'))) {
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

function openPropertyLocationInMap(lat, lng) {
    var url = 'https://www.google.com/maps?q=' + lat + ',' + lng;
    window.open(url, '_blank');
}

function getBookingsOnlineOfflineProperties(region, type) {
    var propertyStatus = $('#selected_property_status').val();
    var userPhone = $.trim(window.localStorage.getItem("tboo_user_phone"));
    var userAuthorization = window.localStorage.getItem('tboo_' + userPhone + "_token");
    var userDetails = window.localStorage.getItem('tboo_' + userPhone + "_details");
    var parseDetails = JSON.parse(userDetails);

    region = $('#all_regions').val();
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
        url: APP_URL + '/admin/' + propertyType + '?property_region=' + region,
        data: {},
        success: function (response) {
            console.log(response);
            $('#farmhouse_status_items').html('');
            $('#property_counts_listed').html(0);
            if (response.status == "success") {
                console.log(response.results);
                $('#region_wise_count').html(0);
                if (response.results.length > 0) {
                    $('#property_counts_listed').html(response.results.length);
                    console.log("adsfasdfasfd");
                    var farmhouse_status_items = '';
                    $.each(response.results, function (key, value) {

                        var booking_start_date = ''
                        var booking_end_date = ''

                        var property_managed_by_number = ((value[".property_managed_by"] !== null) && (value[".property_managed_by"] !== undefined) && (value[".property_managed_by"] !== 'undefined')) ? value[".property_managed_by"] : 'N/A';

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
                                                                <p><b>'+ capitalizeTheFirstLetterSOfEachWordWithSeperatorUnderScore(value.property_name) + ' (Dozzy - ' + value.id + ')</b></p>\
                                                                <p><b>'+ region + '</b></p>\
                                                                <p><b>Partner Number: </b>'+ value.owner_phone + '</p>\
                                                                <p><b>Alternate Number: </b>'+ value.property_alternate_number + '</p>\
                                                                <p><b>Watchman Number: </b>'+ value.property_watch_man_number + '</p>\
                                                                <p><b>Manager Number: </b>'+ property_managed_by_number + '</p>\
                                                                <p><b>Farmhouse Location: </b>'+ value.geo_location + '&nbsp;&nbsp;<button style="border: 1px solid red; border-radius: 10px; padding: 2px; width: 100px;" onClick="openPropertyLocationInMap(' + value.geo_latitude + ', ' + value.geo_longitude + ')">View Map</button></p>\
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
    swal({
        title: "Are you sure?",
        text: "Do you want to delete?",
        type: "warning",
        showCancelButton: true,
        confirmButtonText: "Yes, do it!",
        cancelButtonText: "Cancel"
    }).then((result) => {
        console.log(result.isConfirmed);
        if (result.value) {
            var propertyStatus = $('#selected_property_status').val();
            var userPhone = $.trim(localStorage.getItem("tboo_user_phone"));
            var userAuthorization = localStorage.getItem('tboo_' + userPhone + "_token");
            var userDetails = localStorage.getItem('tboo_' + userPhone + "_details");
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
                success: function () {
                    $('#farmhouse_' + propertyId).hide();
                    swal({
                        title: "Property Deleted Successfully",
                        text: "",
                        type: "success",
                        timer: 2000,
                        showConfirmButton: false
                    });
                },
                error: function (xhr) {
                    swal({
                        title: "Error!",
                        text: "Failed to delete the property.",
                        type: "error",
                        showConfirmButton: true
                    });
                }
            });
        } else {
            console.log("Cancelled to delete");
        }
    });
}

function deleteThisProperty_old(propertyId) {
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

function enablePriceListsForEdit(actionName, propertyId) {
    $('.' + actionName + '_price_boxes_' + propertyId).prop('disabled', false);
    $('#' + actionName + '_save_prices_' + propertyId).show();;
}

function openDetailsToUpdateProperty(propertyId, idd) {
    loadManagerDropdown(propertyId, idd)
    var div = document.getElementById('approved_update_changes_' + propertyId);
    var toggleText = div.previousElementSibling;

    if (div.style.display === 'none' || div.style.display === '') {
        div.style.display = 'block';
        toggleText.innerText = 'Click to Close Details';
    } else {
        div.style.display = 'none';
        toggleText.innerText = 'Click to Open-- Details';
    }
}

function loadManagerDropdown(propertyId, selectedManagerId) {
    var userPhone = $.trim(window.localStorage.getItem("tboo_user_phone"));
    var userAuthorization = window.localStorage.getItem('tboo_' + userPhone + "_token");

    // Assuming role_id for manager is known, e.g., 2
    var roleId = 5;

    $.ajax({
        headers: {
            Accept: "application/json",
            Authorization: userAuthorization
        },
        url: APP_URL + "/admin/users-by-role?role_id=" + roleId,
        type: "GET",
        dataType: "json",
        success: function (response) {
            // console.log(response,'drpp sown repsi');

            if (response.status === "success" && response.results.length > 0) {
                console.log(response, 'llllllllllllll');

                var options = '<select id="manager_select_' + propertyId + '" style="width: 100%; padding: 5px;">';
                options += '<option value="">Select Manager</option>';
                $.each(response.results, function (index, manager) {
                    // console.log(manager,'managersss')
                    // console.log(manager.app_user_id == selectedManagerId,'55555555555555555')
                    var selected = (manager.user_phone == selectedManagerId) ? 'selected' : '';
                    options += '<option value="' + manager.app_user_id + '" ' + selected + '>' + manager.user_phone + '</option>';
                });
                options += '</select>';
                $('#property_managed_by2' + propertyId).html(options);
            } else {
                $('#property_managed_by2' + propertyId).html('<span style="color:red;">No managers found</span>');
            }
        },
        error: function () {
            $('#property_managed_by2' + propertyId).html('<span style="color:red;">Failed to load managers</span>');
        }
    });
}



function escapePropertyHikeHtml(value) {
    return $('<div>').text((value === null || value === undefined || value === '') ? 'N/A' : value).html();
}

function parsePropertyHikes(propertyHikes, propertyId) {
    if (propertyHikes === null || propertyHikes === undefined || propertyHikes === '') {
        return [];
    }

    try {
        var parsedHikes = (typeof propertyHikes === 'string') ? JSON.parse(propertyHikes) : propertyHikes;
        if (!Array.isArray(parsedHikes)) {
            console.error('Property hikes must be an array for property ' + propertyId + '.', propertyHikes);
            return null;
        }
        return parsedHikes;
    } catch (error) {
        console.error('Unable to parse property hikes for property ' + propertyId + '.', error);
        return null;
    }
}

function renderPropertyHikes(propertyId, propertyHikes) {
    var numericPropertyId = parseInt(propertyId, 10);
    if (!isFinite(numericPropertyId)) {
        return '';
    }

    var hikesHTML = '<div class="container-fluid" style="margin-top: 20px; overflow-x: auto;">\
                        <hr>\
                        <div style="display: flex; justify-content: space-between; align-items: center; gap: 10px;">\
                            <h5 style="margin: 0;">Property Hikes</h5>\
                            <button type="button" class="btn btn-primary btn-sm" onClick="event.preventDefault(); event.stopPropagation(); openPropertyHikeModal(' + numericPropertyId + ')">Add Hike</button>\
                        </div>';

    if (propertyHikes === null) {
        hikesHTML += '<p class="text-danger" style="margin-top: 10px;">Unable to load hikes. Check the browser console for details.</p></div>';
        return hikesHTML;
    }
    if (propertyHikes.length === 0) {
        hikesHTML += '<p style="margin-top: 10px;">No hikes added.</p></div>';
        return hikesHTML;
    }

    hikesHTML += '<table class="table table-bordered table-sm" style="margin-top: 10px; min-width: 760px;">\
                    <thead><tr>\
                        <th>Title</th>\
                        <th>Start Date</th>\
                        <th>End Date</th>\
                        <th>Hours</th>\
                        <th>Hike Percentile</th>\
                        <th>Owner Hike Percentile</th>\
                        <th>Action</th>\
                    </tr></thead><tbody>';

    $.each(propertyHikes, function (index, hike) {
        if (!hike || typeof hike !== 'object') {
            return;
        }
        var hikeId = parseInt(hike.hike_id, 10);
        if (!isFinite(hikeId)) {
            console.error('Skipping a property hike without a valid hike_id for property ' + numericPropertyId + '.', hike);
            return;
        }
        hikesHTML += '<tr>\
                        <td>' + escapePropertyHikeHtml(hike.hike_title) + '</td>\
                        <td>' + escapePropertyHikeHtml(hike.hike_start_date) + '</td>\
                        <td>' + escapePropertyHikeHtml(hike.hike_end_date) + '</td>\
                        <td>' + escapePropertyHikeHtml(hike.hike_hours) + '</td>\
                        <td>' + escapePropertyHikeHtml(hike.hike_percentile) + '</td>\
                        <td>' + escapePropertyHikeHtml(hike.owner_hike_percentile) + '</td>\
                        <td><button type="button" style="border: 1px solid red; border-radius: 10px; padding: 1px; width: 80px;" class="b" onClick="event.preventDefault(); event.stopPropagation(); updatePropertyHikeStatus(' + hikeId + ', ' + numericPropertyId + ')">Delete</button></td>\
                    </tr>';
    });

    hikesHTML += '</tbody></table></div>';
    return hikesHTML;
}

function openPropertyHikeModal(propertyId) {
    var form = document.getElementById('propertyHikeForm');
    var modalElement = document.getElementById('propertyHikeModal');
    if (!form || !modalElement || !window.bootstrap || !window.bootstrap.Modal) {
        console.error('The property hike form or Bootstrap modal is unavailable.');
        swal({ title: "Unable to open hike form", text: "Please reload the page and try again.", type: "error" });
        return;
    }

    form.reset();
    $('#hike_property_id').val(propertyId);     
    window.bootstrap.Modal.getOrCreateInstance(modalElement).show();
}

function propertyHikeRequestError(xhr) {
    if (xhr.responseJSON && xhr.responseJSON.message) {
        return xhr.responseJSON.message;
    }
    return 'Request failed with status ' + (xhr.status || 'unknown') + '.';
}

function addPropertyHike() {
    var form = document.getElementById('propertyHikeForm');
    if (!form.checkValidity()) {
        form.reportValidity();
        return;
    }

    var propertyId = parseInt($('#hike_property_id').val(), 10);
    var startDateValue = $('#hike_start_date').val();
    var endDateValue = $('#hike_end_date').val();
    if (!isFinite(propertyId) || endDateValue < startDateValue) {
        swal({ title: "Invalid hike details", text: "The end date must be on or after the start date.", type: "error" });
        return;
    }

    var hikeTitle = $.trim($('#hike_title').val());
    if (!hikeTitle) {
        swal({ title: "Invalid hike details", text: "Enter a hike title.", type: "error" });
        return;
    }

    var userPhone = $.trim(window.localStorage.getItem("tboo_user_phone"));
    var userAuthorization = window.localStorage.getItem('tboo_' + userPhone + "_token");
    var hikeData = {
        property_id: propertyId,
        hike_title: hikeTitle,
        hike_start_date: startDateValue + ' 00:00:00',
        hike_end_date: endDateValue + ' 00:00:00',
        hike_hours: parseInt($('#hike_hours').val(), 10),
        hike_percentile: parseInt($('#hike_percentile').val(), 10),
        owner_hike_percentile: parseInt($('#owner_hike_percentile').val(), 10)
    };

    $('#savePropertyHikeButton').prop('disabled', true);
    $.ajax({
        headers: {
            Accept: "application/json",
            Authorization: userAuthorization
        },
        type: "PUT",
        dataType: 'json',
        crossDomain: true,
        contentType: 'application/json',
        url: APP_URL + '/admin/add-hike',
        data: JSON.stringify(hikeData),
        success: function (response) {
            if (response.status !== "success") {
                swal({ title: "Unable to add hike", text: response.message || "The server did not add the hike.", type: "error" });
                return;
            }
            window.bootstrap.Modal.getOrCreateInstance(document.getElementById('propertyHikeModal')).hide();
            form.reset();
            swal({
                title: "Hike added successfully",
                text: response.message || "",
                timer: 2000,
                type: "success",
                showConfirmButton: false
            });
            getPropertiesByStatus();
        },
        error: function (xhr) {
            swal({ title: "Unable to add hike", text: propertyHikeRequestError(xhr), type: "error" });
        },
        complete: function () {
            $('#savePropertyHikeButton').prop('disabled', false);
        }
    });
}

function updatePropertyHikeStatus(hikeId, propertyId) {
    swal({
        title: "Update hike status?",
        text: `"This will Delete property hike with id: ${hikeId} `,
        type: "error",
        showCancelButton: true,
        confirmButtonText: "Delete Hike",
        cancelButtonText: "Cancel"
    }).then(function (result) {
        if (!result.value) {
            return;
        }

        var userPhone = $.trim(window.localStorage.getItem("tboo_user_phone"));
        var userAuthorization = window.localStorage.getItem('tboo_' + userPhone + "_token");
        $.ajax({
            headers: {
                Accept: "application/json",
                Authorization: userAuthorization
            },
            type: "PUT",
            dataType: 'json',
            crossDomain: true,
            contentType: 'application/json',
            url: APP_URL + '/admin/update-hike-status',
            data: JSON.stringify({
                hike_id: hikeId,
                property_id: propertyId
            }),
            success: function (response) {
                if (response.status !== "success") {
                    swal({ title: "Unable to update hike status", text: response.message || "The server did not update the hike status.", type: "error" });
                    return;
                }
                swal({
                    title: "Hike status updated",
                    text: response.message || "",
                    timer: 2000,
                    type: "success",
                    showConfirmButton: false
                });
                getPropertiesByStatus();
            },
            error: function (xhr) {
                swal({ title: "Unable to update hike status", text: propertyHikeRequestError(xhr), type: "error" });
            }
        });
    });
}

function getPropertiesByStatus(selectedCity = '') {

    $('#farmhouse_status_loader').show();
    $('#farmhouse_status_items').hide();

    var regionName = (selectedCity == '') ? $('#all_regions').val() : defaultCityInRegion;
    $('#all_regions').val(regionName);

    var propertyStatus = $('#selected_property_status').val();
    var userPhone = $.trim(window.localStorage.getItem("tboo_user_phone"));
    var userAuthorization = window.localStorage.getItem('tboo_' + userPhone + "_token");
    var userDetails = window.localStorage.getItem('tboo_' + userPhone + "_details");
    var parseDetails = JSON.parse(userDetails);

    //propertyStatus = 'approved';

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
            url: APP_URL + '/admin/property-by-status?status=' + propertyStatus + '&program_id=1&property_region=' + regionName,
            data: {},
            success: function (response) {
                //console.log(response);
                //$('#farmhouse_status_items').html('');
                if (response.status == "success") {
                    $('#farmhouse_status_loader').hide();
                    $('#farmhouse_status_items').show();
                    //console.log(response.property_details);
                    $('#region_wise_count').html(0);
                    if (response.property_details.length > 0) {
                        $('#region_wise_count').html(response.count);

                        var farmhouse_status_items = '';
                        $.each(response.property_details, function (key, value) {
                            var propertyHikes = parsePropertyHikes(value.property_hikes, value.property_id);

                            var farmHouseLocation = '';
                            if (value.property_status == 'approved') {
                                farmHouseLocation = '<p><b>Farmhouse Location : </b><br />' + value.geo_location + '&nbsp;&nbsp;<button style="border: 1px solid red; border-radius: 10px; padding: 2px; width: 100px;" onClick="openPropertyLocationInMap(' + value.geo_latitude + ', ' + value.geo_longitude + ')">View Map</button></p><br />';
                            }
                            var property_alternate_number = ((value.property_alternate_number !== null) && (value.property_alternate_number !== undefined) && (value.property_alternate_number !== 'undefined')) ? value.property_alternate_number : 'N/A';
                            var property_watch_man_number = ((value.property_watch_man_number !== null) && (value.property_watch_man_number !== undefined) && (value.property_watch_man_number !== 'undefined')) ? value.property_watch_man_number : 'N/A';
                            var property_managed_by_number = ((value.property_managed_by !== null) && (value.property_managed_by !== undefined) && (value.property_managed_by !== 'undefined')) ? value.property_managed_by : 'N/A';
                            //   href="property_details.html?property_id='+ btoa(value.property_id) + '"
                            farmhouse_status_items += '<div class="col-lg-12" id="farmhouse_' + value.property_id + '">\
                                                    <div class="reject-formhouse-1">\
                                                        <a style="cursor: pointer;">\
                                                            <div class="reject-space">\
                                                                <h5><strong>'+ capitalizeTheFirstLetterSOfEachWordWithSeperatorUnderScore(value.property_name) + '</strong> (Dozzy - ' + value.property_id + ')</h5>\
                                                                <p><b>'+ regionName + '</b></p>\
                                                                <p><b>Owner Number: </b>'+ value.owner_phone + '</p>\
                                                                <p><b>Owner Alternate Number: </b>'+ property_alternate_number + '</p>\
                                                                <p><b>Watchman Number: </b>'+ property_watch_man_number + '</p>\
                                                                <p><b>Manager Number: </b>'+ property_managed_by_number + '</p>\
                                                                '+ farmHouseLocation;

                            if (value.property_status == 'approved') {
                                farmhouse_status_items += '<p style="text-align: center; font-weight: bold; cursor:pointer; border-radius: 10px; border: 1px solid red; padding: 10px;" onClick="openDetailsToUpdateProperty(' + value.property_id + ', ' + value.property_managed_by + ')">Click to Open Details</p>';
                                farmhouse_status_items += '<div id="approved_update_changes_' + value.property_id + '" style="display: none;">';

                                var videoURL = ((value.video_link !== null) && (value.video_link !== undefined) && (value.video_link !== 'undefined')) ? value.video_link : '';
                                var instaVideoURL = ((value.insta_video_link !== null) && (value.insta_video_link !== undefined) && (value.insta_video_link !== 'undefined')) ? value.insta_video_link : '';
                                var youtubeVideoURL = ((value.youtube_video_link !== null) && (value.youtube_video_link !== undefined) && (value.youtube_video_link !== 'undefined')) ? value.youtube_video_link : '';

                                farmhouse_status_items += '<br /><p><b>Video Link: </b><input type="text" style="width: 30%; height: 40px;" value="' + videoURL + '" id="property_video_url_' + value.property_id + '" alt="Video Link" title="Video Link" />&nbsp;&nbsp;<img src="images/save_icon.png" title="Save Link" alt="Save Link" id="video_link_save_prices_' + value.property_id + '" style="height: 25px; width: 25px;" onClick="savePriceListForProperty(\'video\', ' + value.property_id + ')"/></p><br /><p><b>Insta Link: </b><input type="text" style="width: 30%; height: 40px;" value="' + instaVideoURL + '" id="insta_video_url_' + value.property_id + '" alt="Video Link" title="Video Link" />&nbsp;&nbsp;<img src="images/save_icon.png" title="Save Link" alt="Save Link" id="video_link_save_prices_' + value.property_id + '" style="height: 25px; width: 25px;" onClick="saveApprovePropertyDetails(\'property\', ' + value.property_id + ')"/></p>';
                                farmhouse_status_items += '<br /><p><b>Youtube Link: </b><input type="text" style="width: 30%; height: 40px;" value="' + youtubeVideoURL + '" id="youtube_video_url_' + value.property_id + '" alt="Video Link" title="Video Link" />&nbsp;&nbsp;<img src="images/save_icon.png" title="Save Link" alt="Save Link" id="video_link_save_prices_' + value.property_id + '" style="height: 25px; width: 25px;" onClick="saveApprovePropertyDetails(\'property\', ' + value.property_id + ')"/></p>';

                                farmhouse_status_items += '<div style="display: flex; gap: 10px; margin-top: 10px;">';

                                // var is_available_for_1_rupee_booking = value.is_available_for_1_rupee_booking;
                                // var is_available_for_free_booking = value.is_available_for_1_rupee_booking;
                                // var is_available_for_bday_booking = value.is_available_for_bday_booking;
                                // var is_dozzy_trusted = value.is_dozzy_trusted;

                                var selected1RupeeYes = (value.is_available_for_1_rupee_booking === 'yes') ? 'selected' : '';
                                var selected1RupeeNo = (value.is_available_for_1_rupee_booking === 'no') ? 'selected' : '';

                                var selectedFreeYes = (value.is_available_for_free_booking === 'yes') ? 'selected' : '';
                                var selectedFreeNo = (value.is_available_for_free_booking === 'no') ? 'selected' : '';

                                var selectedBdayYes = (value.is_available_for_bday_booking === 'yes') ? 'selected' : '';
                                var selectedBdayNo = (value.is_available_for_bday_booking === 'no') ? 'selected' : '';

                                var selectedDozzyYes = (value.is_dozzy_trusted === 'yes') ? 'selected' : '';
                                var selectedDozzyNo = (value.is_dozzy_trusted === 'no') ? 'selected' : '';

                                // Property Details (Left)
                                farmhouse_status_items += '<div style="width: 50%;">\
                                <table border="1" style="width: 100%; border-collapse: collapse;">\
                                <thead>\
                                    <tr>\
                                        <th colspan="6" style="text-align: left; padding: 10px; border: 1px solid #000; color: #070fff">Edit Property Details &nbsp;&nbsp;<img src="images/edit_icon.png" alt="Edit" title="Edit" style="height: 30px; width: 30px;" onClick="enablePriceListsForEdit(\'property\', '+ value.property_id + ')"/>&nbsp;&nbsp;<img src="images/save_icon.png" title="Save" alt="Save" id="property_save_prices_' + value.property_id + '" style="height: 20px; width: 20px; display:none;" onClick="saveApprovePropertyDetails(\'property\', ' + value.property_id + ')"/></th>\
                                    </tr>\
                                </thead>\
                                <tbody>\
                                    <tr>\
                                        <td style="padding: 10px; border: 1px solid #000; text-align: center;"><input type="text" pattern="\\d{10}" maxlength="2" value="'+ value.property_capacity + '" id="property_capacity_' + value.property_id + '" style="width: 100px; height: 40px;" disabled class="property_price_boxes_' + value.property_id + '"/><br /><label style="font-size: 11px;">is Property Capacity</label></td>\
                                        <td style="padding: 10px; border: 1px solid #000; text-align: center;"><input type="text" value="'+ value.area_name + '" id="area_name_' + value.property_id + '" style="width: 100px; height: 40px;" disabled class="property_price_boxes_' + value.property_id + '"/><br /><label style="font-size: 11px;">is Area Name</label></td>\
                                        <td style="padding: 10px; border: 1px solid #000; text-align: center;"><input type="text" pattern="\\d{10}" maxlength="10" value="'+ value.property_alternate_number + '" id="property_alternate_number_' + value.property_id + '" style="width: 100px; height: 40px;" disabled class="property_price_boxes_' + value.property_id + '"/><br /><label style="font-size: 11px;">is Alternate Number</label></td>\
                                        <td style="padding: 10px; border: 1px solid #000; text-align: center;"><input type="text" pattern="\\d{10}" maxlength="10" value="'+ value.property_watch_man_number + '" id="property_watch_man_number_' + value.property_id + '" style="width: 100px; height: 40px;" disabled class="property_price_boxes_' + value.property_id + '"/><br /><label style="font-size: 11px;">is Watchman Number</label></td>\
                                    </tr>\
                                    <tr>\
                                        <td style="padding: 10px; border: 1px solid #000; text-align: center;"><select class="property_price_boxes_'+ value.property_id + '" style="width: 70%; height: 30px; font-size: 11px;"  disabled id="is_available_for_1_rupee_booking_' + value.property_id + '"><option value="no"' + selected1RupeeNo + '>No</option><option value="yes" ' + selected1RupeeYes + '>Yes</option><</select><br /><label style="font-size: 11px;">for 1 Rupee Booking?</label></td>\
                                        <td style="padding: 10px; border: 1px solid #000; text-align: center;"><select class="property_price_boxes_'+ value.property_id + '" style="width: 70%; height: 30px; font-size: 11px;"  disabled id="is_available_for_free_booking_' + value.property_id + '"><option value="no"' + selectedFreeNo + '>No</option><option value="yes"' + selectedFreeYes + '>Yes</option><</select><br /><label style="font-size: 11px;">for Free Booking?</label></td>\
                                        <td style="padding: 10px; border: 1px solid #000; text-align: center;"><select class="property_price_boxes_'+ value.property_id + '" style="width: 70%; height: 30px; font-size: 11px;"  disabled id="is_available_for_bday_booking_' + value.property_id + '"><option value="no"' + selectedBdayNo + '>No</option><option value="yes"' + selectedBdayYes + '>Yes</option><</select><br /><label style="font-size: 11px;">for Birthday Booking</label></td>\
                                        <td style="padding: 10px; border: 1px solid #000; text-align: center;"><select class="property_price_boxes_'+ value.property_id + '" style="width: 70%; height: 30px; font-size: 11px;"  disabled id="is_dozzy_trusted_' + value.property_id + '"><option value="no"' + selectedDozzyNo + '>No</option><option value="yes"' + selectedDozzyYes + '>Yes</option><</select><br /><label style="font-size: 11px;">is Dozzy Trusted?</label></td>\
                                        <td style="padding: 10px; border: 1px solid #000; text-align: center;"><label style="font-size: 11px;">Manager No</label><p id="property_managed_by2'+ value.property_id + '"></p></td>\
                                    </tr>\
                                </tbody>\
                                </table>\
                                </div>';

                                // Amenities (Right)
                                farmhouse_status_items += '<div style="width: 50%;">\
                                    <table border="1" style="width: 100%; border-collapse: collapse;">\
                                    <thead>\
                                        <tr>\
                                            <th colspan="6" style="text-align: left; padding: 10px; border: 1px solid #000; color: #070fff">Edit Amenities &nbsp;&nbsp;\
                                                <img src="images/edit_icon.png" alt="Edit" title="Edit" style="height: 30px; width: 30px;" onClick="enablePriceListsForEdit(\'property_aminities\', '+ value.property_id + ')"/>&nbsp;&nbsp;\
                                                <img src="images/save_icon.png" title="Save" alt="Save" id="property_aminities_save_prices_'+ value.property_id + '" style="height: 20px; width: 20px; display:none;" onClick="updatePropertyAddons(' + value.property_id + ')"/>\
                                            </th>\
                                        </tr>\
                                    </thead>\
                                    <tbody>';

                                // First row: amenity names as headers
                                // farmhouse_status_items += '<tr>';
                                // $.each(JSON.parse(value.addons), function (addon_key, addon_value) {
                                //     farmhouse_status_items += '<th style="padding: 10px; border: 1px solid #000; text-align: center;">' +
                                //         capitalizeTheFirstLetterSOfEachWordWithSeperatorUnderScore(addon_value.attribute_name.replace("addon_", "")) +
                                //         '</th>';
                                // });
                                // farmhouse_status_items += '</tr>';

                                // Second row: values as input boxes
                                farmhouse_status_items += '<tr>';
                                $.each(JSON.parse(value.addons), function (addon_key, addon_value) {
                                    farmhouse_status_items += '<td style="padding: 10px; border: 1px solid #000; text-align: center;">\
                                             ₹ <input type="text" value="'+ addon_value.attribute_value + '" id="property_aminities_' + addon_value.attribute_name + '_' + value.property_id + '" \
                                            style="width: 70px; height: 40px;" disabled class="property_aminities_price_boxes_'+ value.property_id + '"/>\
                                        <br /><label style="font-size: 11px;">for ' +
                                        capitalizeTheFirstLetterSOfEachWordWithSeperatorUnderScore(addon_value.attribute_name.replace("addon_", "")) +
                                        '</label></td>';
                                });
                                farmhouse_status_items += '</tr>';

                                farmhouse_status_items += '</tbody>\
                                    </table>\
                                    </div>';

                                farmhouse_status_items += '</div>'; // end flex for Property + Amenities

                                // ========== NEXT ROW (Owner + Customer Prices) ==========
                                farmhouse_status_items += '<div style="display: flex; gap: 10px; margin-top: 10px;">';

                                // Owner Prices (Left)
                                farmhouse_status_items += '<div style="width: 50%;">\
                                <table border="1" style="width: 100%; border-collapse: collapse;">\
                                <thead>\
                                    <tr>\
                                        <th colspan="6" style="text-align: left; padding: 10px; border: 1px solid #000; color: #070fff">Edit Owner Prices &nbsp;&nbsp;<img src="images/edit_icon.png" alt="Edit Prices" title="Edit Prices" style="height: 30px; width: 30px;" onClick="enablePriceListsForEdit(\'owner\', '+ value.property_id + ')"/>&nbsp;&nbsp;<img src="images/save_icon.png" title="Save Prices" alt="Save Prices" id="owner_save_prices_' + value.property_id + '" style="height: 20px; width: 20px; display:none;" onClick="savePriceListForProperty(\'owner\', ' + value.property_id + ')"/></th>\
                                    </tr>\
                                </thead>\
                                <tbody>\
                                    <tr>\
                                        <td style="padding: 10px; border: 1px solid #000; text-align: center;"> ₹ <input type="text" value="'+ value.owner_weekday_prices + '" id="owner_weekday_prices_' + value.property_id + '" style="width: 60px; height: 40px;" disabled class="owner_price_boxes_' + value.property_id + '"/><br /><label style="font-size: 11px;">for Weekday</label></td>\
                                        <td style="padding: 10px; border: 1px solid #000; text-align: center;"> ₹ <input type="text" value="'+ value.owner_weekend_prices + '" id="owner_weekend_prices_' + value.property_id + '" style="width: 60px; height: 40px;" disabled class="owner_price_boxes_' + value.property_id + '"/><br /><label style="font-size: 11px;">for Weekend</label></td>\
                                        <td style="padding: 10px; border: 1px solid #000; text-align: center;"> ₹ <input type="text" value="'+ value.owner_weekend_night_price + '" id="owner_weekend_night_price_' + value.property_id + '" style="width: 60px; height: 40px;" disabled class="owner_price_boxes_' + value.property_id + '"/><br /><label style="font-size: 11px;">for Weekend Night</label></td>\
                                        <td style="padding: 10px; border: 1px solid #000; text-align: center;"> ₹ <input type="text" value="'+ value.owner_morning_prices + '" id="owner_morning_prices_' + value.property_id + '" style="width: 60px; height: 40px;" disabled class="owner_price_boxes_' + value.property_id + '"/><br /><label style="font-size: 11px;">for Morning</label></td>\
                                    </tr>\
                                    <tr>\
                                        <td style="padding: 10px; border: 1px solid #000; text-align: center;"> ₹ <input type="text" value="'+ value.owner_night_prices + '" id="owner_night_prices_' + value.property_id + '" style="width: 60px; height: 40px;" disabled class="owner_price_boxes_' + value.property_id + '"/><br /><label style="font-size: 11px;">for Night</label></td>\
                                        <td style="padding: 10px; border: 1px solid #000; text-align: center;"> ₹ <input type="text" value="'+ value.owner_weekend_midday_price + '" id="owner_weekend_midday_price_' + value.property_id + '" style="width: 60px; height: 40px;" disabled class="owner_price_boxes_' + value.property_id + '"/><br /><label style="font-size: 11px;">for Weekend Mid Day<br />(3pm to 1pm)</label></td>\
                                        <td style="padding: 10px; border: 1px solid #000; text-align: center;"> ₹ <input type="text" value="'+ value.owner_weekday_midday_price + '" id="owner_weekday_midday_price_' + value.property_id + '" style="width: 60px; height: 40px;" disabled class="owner_price_boxes_' + value.property_id + '"/><br /><label style="font-size: 11px;">for Weekday Mid day<br />(3pm to 1pm)</label></td>\
                                        <td style="padding: 10px; border: 1px solid #000; text-align: center;"> ₹ <input type="text" value="'+ value.owner_weekday_evening_price + '" id="owner_weekday_evening_price_' + value.property_id + '" style="width: 60px; height: 40px;" disabled class="owner_price_boxes_' + value.property_id + '"/><br /><label style="font-size: 11px;">for Weekday Evening<br />(6pm to 4pm)</label></td>\
                                    </tr>\
                                </tbody>\
                                </table>\
                                </div>';

                                // Customer Prices (Right)
                                farmhouse_status_items += '<div style="width: 50%;">\
                                <table border="1" style="width: 100%; border-collapse: collapse;">\
                                <thead>\
                                    <tr>\
                                        <th colspan="6" style="text-align: left; padding: 10px; border: 1px solid #000; color: #070fff">Edit Customer Prices &nbsp;&nbsp;<img src="images/edit_icon.png" alt="Edit Prices" title="Edit Prices" style="height: 30px; width: 30px;" onClick="enablePriceListsForEdit(\'customer\', '+ value.property_id + ')"/>&nbsp;&nbsp;<img src="images/save_icon.png" title="Save Prices" alt="Save Prices" id="customer_save_prices_' + value.property_id + '" style="height: 20px; width: 20px; display:none;" onClick="savePriceListForProperty(\'customer\', ' + value.property_id + ')"/></th>\
                                    </tr>\
                                </thead>\
                                <tbody>\
                                    <tr>\
                                        <td style="padding: 10px; border: 1px solid #000; text-align: center;"> ₹ <input type="text" value="'+ value.property_price + '" id="property_price_' + value.property_id + '" style="width: 60px; height: 40px;" disabled class="customer_price_boxes_' + value.property_id + '"/><br /><label style="font-size: 11px;">for Weekday</label></td>\
                                        <td style="padding: 10px; border: 1px solid #000; text-align: center;"> ₹ <input type="text" value="'+ value.property_weekend_price + '" id="property_weekend_price_' + value.property_id + '" style="width: 60px; height: 40px;" disabled class="customer_price_boxes_' + value.property_id + '"/><br /><label style="font-size: 11px;">for Weekend</label></td>\
                                        <td style="padding: 10px; border: 1px solid #000; text-align: center;"> ₹ <input type="text" value="'+ value.property_weekend_night_price + '" id="property_weekend_night_price_' + value.property_id + '" style="width: 60px; height: 40px;" disabled class="customer_price_boxes_' + value.property_id + '"/><br /><label style="font-size: 11px;">for Weekend Night</label></td>\
                                        <td style="padding: 10px; border: 1px solid #000; text-align: center;"> ₹ <input type="text" value="'+ value.customer_morning_prices + '" id="customer_morning_prices_' + value.property_id + '" style="width: 60px; height: 40px;" disabled class="customer_price_boxes_' + value.property_id + '"/><br /><label style="font-size: 11px;">for Morning</label></td>\
                                    </tr>\
                                        <td style="padding: 10px; border: 1px solid #000; text-align: center;"> ₹ <input type="text" value="'+ value.customer_night_prices + '" id="customer_night_prices_' + value.property_id + '" style="width: 60px; height: 40px;" disabled class="customer_price_boxes_' + value.property_id + '"/><br /><label style="font-size: 11px;">for Night</label></td>\
                                        <td style="padding: 10px; border: 1px solid #000; text-align: center;"> ₹ <input type="text" value="'+ value.weekend_midday_price + '" id="weekend_midday_price_' + value.property_id + '" style="width: 60px; height: 40px;" disabled class="customer_price_boxes_' + value.property_id + '"/><br /><label style="font-size: 11px;">for Weekend Mid Day<br />(3pm to 1pm)</label></td>\
                                        <td style="padding: 10px; border: 1px solid #000; text-align: center;"> ₹ <input type="text" value="'+ value.weekday_midday_price + '" id="weekday_midday_price_' + value.property_id + '" style="width: 60px; height: 40px;" disabled class="customer_price_boxes_' + value.property_id + '"/><br /><label style="font-size: 11px;">for Weekday Mid Day<br />(3pm to 1pm)</label></td>\
                                        <td style="padding: 10px; border: 1px solid #000; text-align: center;"> ₹ <input type="text" value="'+ value.weekday_evening_price + '" id="weekday_evening_price_' + value.property_id + '" style="width: 60px; height: 40px;" disabled class="customer_price_boxes_' + value.property_id + '"/><br /><label style="font-size: 11px;">for Weekday Evening<br />(6pm to 4pm)</label></td>\
                                    <tr>\
                                    </tr>\
                                </tbody>\
                                </table>\
                                </div>';

                                farmhouse_status_items += '</div>'; // end flex for Owner + Customer



                                farmhouse_status_items += '</div>';
                            }
                            farmhouse_status_items += renderPropertyHikes(value.property_id, propertyHikes);

                            var showPropertyOfflineIcon = '';
                            if (value.property_status == 'approved') {
                                showPropertyOfflineIcon = '<img onClick="openPopUpForPropertyReason(' + value.property_id + ')" src="images/property_offline_icon.png" style="height: 30px; width: 30px;" id="delete_' + value.property_id + '" title="Complete Offline Property" alt="Complete Offline Property" />&nbsp;&nbsp;';
                            }

                            if (value.property_status == 'offline') {
                                showPropertyOfflineIcon = '<img onClick="ChangePropertyStatusToOnline(' + value.property_id + ')" src="images/property_online_icon.png" style="height: 30px; width: 30px;" id="delete_' + value.property_id + '" title="Online Property" alt="Online Property" />&nbsp;&nbsp;';
                            }

                            farmhouse_status_items += '<br><p style="text-align: right;"><b>Property Status : ' + capitalizeTheFirstLetterSOfEachWordWithSeperatorUnderScore(value.property_status) + '</b></p>\
                                                                <p style="text-align: right;">\
                                                                '+ showPropertyOfflineIcon + '\
                                                                <img onClick="deleteThisProperty('+ value.property_id + ')" src="images/trash_property.png" style="height: 20px; width: 20px;" id="delete_' + value.property_id + '" title="Delete Property" alt="Delete Property" /></p>\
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

function savePriceListForProperty(actionName, propertyId) {

    var userPhone = $.trim(window.localStorage.getItem("tboo_user_phone"));
    var userAuthorization = window.localStorage.getItem('tboo_' + userPhone + "_token");
    var userRoleId = window.localStorage.getItem('tboo_' + userPhone + "_roleid");
    var userDetails = window.localStorage.getItem('tboo_' + userPhone + "_details");
    var parseDetails = JSON.parse(userDetails);
    var appUserId = parseDetails['id'];

    var owner_weekday_prices = $('#owner_weekday_prices_' + propertyId).val();
    var owner_weekend_prices = $('#owner_weekend_prices_' + propertyId).val();
    var owner_weekend_night_price = $('#owner_weekend_night_price_' + propertyId).val();
    var owner_morning_prices = $('#owner_morning_prices_' + propertyId).val();
    var owner_night_prices = $('#owner_night_prices_' + propertyId).val();
    var owner_weekend_midday_price = $('#owner_weekend_midday_price_' + propertyId).val();
    var owner_weekday_midday_price = $('#owner_weekday_midday_price_' + propertyId).val();
    var owner_weekday_evening_price = $('#owner_weekday_evening_price_' + propertyId).val();

    var property_price = $('#property_price_' + propertyId).val();
    var property_weekend_price = $('#property_weekend_price_' + propertyId).val();
    var property_weekend_night_price = $('#property_weekend_night_price_' + propertyId).val();
    var customer_morning_prices = $('#customer_morning_prices_' + propertyId).val();
    var customer_night_prices = $('#customer_night_prices_' + propertyId).val();
    var weekend_midday_price = $('#weekend_midday_price_' + propertyId).val();
    var weekday_midday_price = $('#weekday_midday_price_' + propertyId).val();
    var weekday_evening_price = $('#weekday_evening_price_' + propertyId).val();

    var property_video_url = '';
    var insta_video_url = $('insta_video_url_' + propertyId).val();
    var youtube_video_url = $('#youtube_video_url' + propertyId).val();

    var jsonPostData = JSON.stringify({ 'owner_weekday_prices': owner_weekday_prices, 'owner_weekend_prices': owner_weekend_prices, 'owner_weekend_night_price': owner_weekend_night_price, 'owner_morning_prices': owner_morning_prices, 'owner_night_prices': owner_night_prices, 'property_price': property_price, 'property_weekend_price': property_weekend_price, 'property_weekend_night_price': property_weekend_night_price, 'customer_morning_prices': customer_morning_prices, 'customer_night_prices': customer_night_prices, 'app_user_id': appUserId, 'property_id': propertyId, 'video_link': insta_video_url, 'insta_video_link': insta_video_url, 'youtube_video_link': youtube_video_url, 'owner_weekend_midday_price': owner_weekend_midday_price, 'owner_weekday_midday_price': owner_weekday_midday_price, 'owner_weekday_evening_price': owner_weekday_evening_price, 'weekend_midday_price': weekend_midday_price, 'weekday_midday_price': weekday_midday_price, 'weekday_evening_price': weekday_evening_price });

    $.ajax({
        headers: {
            Accept: "application/json",
            Authorization: userAuthorization
        },
        type: "PUT",
        dataType: 'json',
        crossDomain: true,
        contentType: 'application/json',
        url: APP_URL + '/admin/update-property-prices',
        data: jsonPostData,
        success: function (response) {
            $('.' + actionName + '_price_boxes_' + propertyId).prop('disabled', true);
            $('#' + actionName + '_save_prices_' + propertyId).hide();
            swal({
                title: "Property Details Updated Successfully",
                text: "",
                timer: 2000,
                type: "success",
                showConfirmButton: false
            });
            return false;
        }
    });
}

function saveApprovePropertyDetails(actionName, propertyId) {

    var userPhone = $.trim(window.localStorage.getItem("tboo_user_phone"));
    var userAuthorization = window.localStorage.getItem('tboo_' + userPhone + "_token");
    var userRoleId = window.localStorage.getItem('tboo_' + userPhone + "_roleid");
    var userDetails = window.localStorage.getItem('tboo_' + userPhone + "_details");
    var parseDetails = JSON.parse(userDetails);
    var appUserId = parseDetails['id'];

    var property_capacity = $('#property_capacity_' + propertyId).val();
    var area_name = $('#area_name_' + propertyId).val();
    var property_alternate_number = $('#property_alternate_number_' + propertyId).val();
    var property_watch_man_number = $('#property_watch_man_number_' + propertyId).val();
    var is_available_for_1_rupee_booking = $('#is_available_for_1_rupee_booking_' + propertyId).val();
    var is_available_for_free_booking = $('#is_available_for_free_booking_' + propertyId).val();
    var is_available_for_bday_booking = $('#is_available_for_bday_booking_' + propertyId).val();
    var is_dozzy_trusted = $('#is_dozzy_trusted_' + propertyId).val();
    var video_link = '';
    var youtube_video_link = $('#youtube_video_url_' + propertyId).val();
    var insta_video_link = $('#insta_video_url_' + propertyId).val();
    // var property_managed_by2 = $('#property_managed_by2' + propertyId).val() || 0;
    //  CORRECT: Targets the actual <select> element via its generated ID
var property_managed_by2 = $('#manager_select_' + propertyId).val() || 0;

    var jsonPostData = JSON.stringify({ 'property_capacity': property_capacity, 'area_name': area_name, 'property_alternate_number': property_alternate_number, 'property_watch_man_number': property_watch_man_number, 'property_id': propertyId, 'is_available_for_1_rupee_booking': is_available_for_1_rupee_booking, 'is_available_for_free_booking': is_available_for_free_booking, 'is_available_for_bday_booking': is_available_for_bday_booking, 'is_available_for_bday_booking': is_available_for_bday_booking, 'property_managed_by': property_managed_by2, 'youtube_video_link': youtube_video_link, 'insta_video_link': insta_video_link, 'video_link': '' });

    $.ajax({
        headers: {
            Accept: "application/json",
            Authorization: userAuthorization
        },
        type: "PUT",
        dataType: 'json',
        crossDomain: true,
        contentType: 'application/json',
        url: APP_URL + '/admin/update-property-details',
        data: jsonPostData,
        success: function (response) {
            $('.' + actionName + '_price_boxes_' + propertyId).prop('disabled', true);
            $('#' + actionName + '_save_prices_' + propertyId).hide();
            swal({
                title: "Property Details Updated Successfully",
                text: "",
                timer: 2000,
                type: "success",
                showConfirmButton: false
            });
            return false;
        }
    });
}

function openSwalToChangeStatus(bookingId) {
    var swalTitle = 'Change Booking Status';
    var swalHTML = '<select style="width: 450px;height: 40px;color: #000000;" id="booking_status_' + bookingId + '">\
                        <option value=""> - Select Status - </option>\
                        <option value="cleaned">Cleaned</option>\
                        <option value="occupied">Occupied</option>\
                        <option value="vacated">Vacated</option>\
                        </select>';
    swalHTML += '<br /><br /><textarea style="resize: none;"rows="5" cols="45" id="booking_status_reason_' + bookingId + '" placeholder="Clearly Enter Reason" ></textarea>';
    swalHTML += '<span style="display: none; color: red;" id="booking_status_error_' + bookingId + '">All Above are Mandatory</span>';
    swalHTML += '<br /><br /><input type="button" class="btn btn-link btn-primary" id="change_status_button_' + bookingId + '" role="button" onClick="ChangeBookingStatusWithReason(' + bookingId + ')" value="Save" />';
    swal({
        title: swalTitle,
        html: swalHTML,
        showConfirmButton: false
    });
}

function openPopUpForPropertyReason(propertyId) {
    var swalTitle = 'Change Property Status';
    var swalHTML = '<input style="width: 98%" type="text" id="property_reason_title_' + propertyId + '" placeholder="Enter Title" /><br /><br />';
    swalHTML += '<textarea style="resize: none;"rows="5" cols="45" id="property_status_reason_' + propertyId + '" placeholder="Clearly Enter Reason" ></textarea>';
    swalHTML += '<span style="display: none; color: red;" id="property_status_error_' + propertyId + '">All Above are Mandatory</span>';
    swalHTML += '<br /><br /><input type="button" class="btn btn-link btn-primary" id="change_status_button_' + propertyId + '" role="button" onClick="ChangePropertyStatusWithReason(' + propertyId + ')" value="Save" />';
    swal({
        title: swalTitle,
        html: swalHTML,
        showConfirmButton: false
    });
}

function ChangePropertyStatusToOnline(propertyId) {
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
        url: APP_URL + '/admin/make-online?property_id=' + propertyId,
        data: {},
        success: function (response) {
            $('#farmhouse_' + propertyId).hide();
            swal({
                title: "Property moved to Online Successfully",
                text: "",
                timer: 2000,
                type: "success",
                showConfirmButton: false
            });
            return false;
        }
    });
}

function ChangePropertyStatusWithReason(propertyId) {
    var propertyTitle = $('#property_reason_title_' + propertyId).val();
    var propertyStatusReason = $('#property_status_reason_' + propertyId).val();

    if ((propertyTitle == "") && (propertyStatusReason.trim() == "")) {
        $('#property_status_error_' + propertyId).show();
    } else {
        $('#property_status_error_' + propertyId).hide();
        var userPhone = $.trim(window.localStorage.getItem("tboo_user_phone"));
        var userAuthorization = window.localStorage.getItem('tboo_' + userPhone + "_token");
        var userRoleId = window.localStorage.getItem('tboo_' + userPhone + "_roleid");
        var userDetails = window.localStorage.getItem('tboo_' + userPhone + "_details");
        var parseDetails = JSON.parse(userDetails);
        var appUserId = parseDetails['id'];

        var jsonPostData = JSON.stringify({ 'property_id': propertyId, 'offline_title': propertyTitle, 'offline_reason': propertyStatusReason });

        $.ajax({
            headers: {
                Accept: "application/json",
                Authorization: userAuthorization
            },
            type: "PUT",
            dataType: 'json',
            crossDomain: true,
            contentType: 'application/json',
            url: APP_URL + '/admin/make-offline',
            data: jsonPostData,
            success: function (response) {
                $('#farmhouse_' + propertyId).hide();
                swal({
                    title: "Property Completely Offlined Successfully",
                    text: "",
                    timer: 2000,
                    type: "success",
                    showConfirmButton: false
                });
                return false;
            }
        });
    }
}

function ChangeBookingStatusWithReason(bookingId) {
    var bookingStatus = $('#booking_status_' + bookingId).val();
    var bookingStatusReason = $('#booking_status_reason_' + bookingId).val();

    if ((bookingStatus == "") && (bookingStatusReason.trim() == "")) {
        $('#booking_status_error_' + bookingId).show();
    } else {
        $('#booking_status_error_' + bookingId).hide();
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
            url: APP_URL + '/admin/update-booking-status?booking_id=' + bookingId + "&booking_status=" + bookingStatus + "&reason=" + bookingStatusReason,
            data: {},
            success: function (response) {
                getBookingsByStatus(defaultCityInRegion);
                swal({
                    title: "Booking Status Changed Successfully",
                    text: "",
                    timer: 2000,
                    type: "success",
                    showConfirmButton: false
                });
                return false;
            }
        });
    }
}

function getBookingsByStatus(selectedCity = '') {
    $('#farmhouse_bookings_loader').show();
    $('#farmhouse_status_items').hide();
    var regionName = (selectedCity == '') ? $('#all_regions').val() : defaultCityInRegion;
    $('#all_regions').val(regionName);

    var propertyStatus = $('#selected_property_status').val();

    var userPhone = $.trim(window.localStorage.getItem("tboo_user_phone"));
    var userAuthorization = window.localStorage.getItem('tboo_' + userPhone + "_token");
    var userRoleId = window.localStorage.getItem('tboo_' + userPhone + "_roleid");
    var userDetails = window.localStorage.getItem('tboo_' + userPhone + "_details");
    var parseDetails = JSON.parse(userDetails);
    var appUserId = (userRoleId == 3) ? 0 : parseDetails['id'];

    $.ajax({
        headers: {
            Accept: "application/json",
            Authorization: userAuthorization
        },
        type: "GET",
        dataType: 'json',
        crossDomain: true,
        contentType: 'application/json',
        url: APP_URL + '/admin/property-bookings?status=' + propertyStatus + "&property_managed_by=" + appUserId + '&property_region=' + regionName,
        data: {},
        success: function (response) {
            $('#farmhouse_status_items').html('');
            if (response.status == "success") {
                $('#farmhouse_bookings_loader').hide();
                $('#farmhouse_status_items').show();

                $('#region_wise_count').html(0);
                // if (response.results.length > 0) {
                //     $('#region_wise_count').html(response.count);
                //     $
                //     var farmhouse_status_items = '';
                //     $.each(response.results, function (key, value) {
                if (response.results.length > 0) {

                    $('#region_wise_count').html(response.count);
                    var farmhouse_status_items = '';

                    // ✅ Sort results by booking_start_date descending (latest first)
                    // response.results.sort(function(a, b) {
                    //     return new Date(b.booking_start_date) - new Date(a.booking_start_date);
                    // });

                    $.each(response.results, function (key, value) {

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
                                var personCount = '';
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

                        var changeStatusButton = '';
                        if (value.booking_status == 'booked') {
                            changeStatusButton = '&nbsp;&nbsp;<img src="images/change_status_gear_icon.svg" style="width: 20px; height: 20px; cursor: pointer;" onClick="openSwalToChangeStatus(' + value.booking_id + ')" alt="Change Booking Status" title="Change Booking Status" />';
                        }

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
                                                                    <p><b>'+ capitalizeTheFirstLetterSOfEachWordWithSeperatorUnderScore(value.property_name) + ' (Dozzy - ' + value.property_id + ')</b></p>\
                                                                    <p><b>'+ regionName + '</b></p>\
                                                                    <p><b>Customer Number: </b>'+ value.customer_number + '</p>\
                                                                    <p><b>Customer Alternate Number: </b>'+ user_alternate_number + '</p>\
                                                                    <p><b>Partner Number: </b>'+ value.property_alternate_number + '</p>\
                                                                    <p><b>Watchman Number: </b>'+ value.property_watch_man_number + '</p>\
                                                                    <p><b>Manager Number: </b>'+ value.property_managed_by + '</p>\
                                                                    <p><b>Farmhouse Location: </b><br />'+ value.geo_location + '&nbsp;&nbsp;<button style="border: 1px solid red; border-radius: 10px; padding: 2px; width: 100px;" onClick="openPropertyLocationInMap(' + value.geo_latitude + ', ' + value.geo_longitude + ')">View Map</button></p>\
                                                                </div>\
                                                            </a>\
                                                            <div class="paddlefttop">\
                                                                <div class="reject-list2">\
                                                                    <p>'+ booking_start_date.substring(0, 12) + '' + convert24HourTo12Hour(booking_start_date.substring(12)) + ' <span class="space-bottom">' + value.booking_hours + ' Hours</span> ' + booking_end_date.substring(0, 12) + '' + convert24HourTo12Hour(booking_end_date.substring(12)) + '</p>\
                                                                    <!-- <p style="font-size: 18px;">Booking Status : </p> -->\
                                                                </div>\
                                                            </div>\
                                                        </div>\
                                                        Wallet Points Used: <span id="cashback_used_'+ value.booking_id + '">' + value.cashback_used + '</span><br />\
                                                        Cleaning Amount:  ₹ <span id="cleaning_amount_'+ value.booking_id + '">' + value.cleaning_amount + '</span><br />\
                                                        Total Booking Amount: ₹ <span id="booking_price_'+ value.booking_id + '">' + value.booking_price + '</span><br />\
                                                        Paid Amount:  ₹ <span id="paid_amount_'+ value.booking_id + '">' + value.amount_tobe_paid_for_ui + '</span><br />\
                                                        Remaining Amount:  ₹ <span id="remaining_amount_'+ value.booking_id + '">' + value.booking_remaining_amount + '</span><br />\
                                                        <p style="font-size: 18px; text-align: center;">Booking Status : <b>'+ capitalizeTheFirstLetterSOfEachWordWithSeperatorUnderScore(value.booking_status) + '</b>' + changeStatusButton + '</p>\
                                                        <br /><b>Booking Add-Ons:</b><hr />'+ bookingAddOnsHTML + '\
                                                    </div>\
                                                        <input type="hidden" id="booking_startdate_div_'+ value.booking_id + '" style="padding: 10px 0 0 10px; display:block;" value="' + value.booking_start_date + '">\
                                                        <input type="hidden" id="booking_enddate_div_'+ value.booking_id + '" style="padding: 10px 0 0 10px; display:block;" value="' + value.booking_end_date + '">\
                                                        <input type="hidden" id="booking_cashback_used_'+ value.booking_id + '" style="padding: 10px 0 0 10px; display:block;" value="' + value.cashback_used + '">\
                                                        <input type="hidden" id="booking_discount_applied_'+ value.booking_id + '" style="padding: 10px 0 0 10px; display:block;" value="' + value.discount_applied + '">\
                                                        <input type="hidden" id="booking_hours_'+ value.booking_id + '" style="padding: 10px 0 0 10px; display:block;" value="' + value.booking_hours + '">\
                                                    <br /><br />\
                                                    <div style="text-align: right; '+ showCancelButton + '">\
                                                        <b>Actions:</b> <select id="change_status1_'+ value.booking_id + '" style="width: 150px; height: 30px; display:none;" >\
                                                            <option value="select">Select Status</option>\
                                                            <option value="canceled">Cancel Booking</option>\
                                                        </select>';

                        if (userRoleId != 4) { //hide Replace and Cancel bookings for Approval Team
                            if ((value.booking_status == 'booked') || (value.booking_status == 'property_not_available')) {
                                farmhouse_status_items += '&nbsp;&nbsp;<img alt="Replace Booking" title="Replace Booking" src="images/replace.png" id="replace_status_' + value.booking_id + '"  style="height: 20px; width: 20px; cursor:pointer;" onClick="showAvailablePropertiesForReplace(' + value.booking_id + ');"/>&nbsp;&nbsp;';
                            }

                            farmhouse_status_items += '<img alt="Cancel Booking" title="Cancel Booking" src="images/cancel_button.webp" id="change_status_' + value.booking_id + '"  style="height: 30px; width: 30px; cursor:pointer;" onClick="showBookingReasonBox(' + value.booking_id + ');"/><br />\
                                                            <div id="status_changes_div_'+ value.booking_id + '" style="padding: 10px 0 0 10px; display:none;">\
                                                            <textarea id="reason_'+ value.booking_id + '" cols="30" rows="3" placeholder="Enter Reason"></textarea><br />\
                                                                <span style="color: red; display:none;" id="status_error_'+ value.booking_id + '">Please Enter Reason.</span>\
                                                                <input type="button" name="select_status" value="Save" onClick="submitReasonWithStatus('+ value.booking_id + ', \'canceled\');"/>\
                                                            </div>';
                        } else {
                            farmhouse_status_items += '<span style="color: red;">- Actions Ignored - </span>';
                        }


                        farmhouse_status_items += '</div>\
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

function showAvailablePropertiesForReplace(bookingId) {

    var searchStartDate = $('#booking_startdate_div_' + bookingId).val().replace("T", " ");
    var searchEndDate = $('#booking_enddate_div_' + bookingId).val().replace("T", " ");
    var prevPaidAmount = $('#paid_amount_' + bookingId).html();
    var oldBookingRemainingAmount = $('#remaining_amount_' + bookingId).html();
    var cashBackused = $('#booking_cashback_used_' + bookingId).val();
    var discountApplied = $('#booking_discount_applied_' + bookingId).val();
    var bookingDays = parseInt($('#booking_hours_' + bookingId).val() / 23);

    var bookingPrice = $('#new_property_price_div_' + bookingId).html();
    var prevBookingPrice = $('#booking_price_' + bookingId).html();
    var remainingAmountFromOldBooking = (parseInt(bookingPrice) - parseInt(prevBookingPrice));
    $('#remaining_amount_price_div_' + bookingId).html(remainingAmountFromOldBooking);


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
        url: APP_URL + '/admin/available-properties?start_date=' + searchStartDate + '&end_date=' + searchEndDate,
        data: {},
        success: function (response) {
            if (response.status == "success") {
                var propertyHTML = '<div class="row">';
                propertyHTML = '<div class="col-xl-2 col-lg-2 col-12">';
                propertyHTML += '<select id="new_property_id_' + bookingId + '" onChange="getPropertyPriceList(' + bookingId + ', this.value)" style="width: 450px;height: 40px;color: #000000;">';
                propertyHTML += '<option value="0"> - Select Property - </option>';
                $.each(response.results, function (key, value) {
                    propertyHTML += "<option value=" + value.property_id + ">" + capitalizeTheFirstLetterSOfEachWordWithSeperatorUnderScore(value.property_name) + " (" + capitalizeTheFirstLetterSOfEachWordWithSeperatorUnderScore(value.property_region) + ") </option>";
                })
                propertyHTML += '<select>';
                propertyHTML += '</div>';

                propertyHTML += '<div style="width: 95%;">';
                propertyHTML += '<table id="replace_table_' + bookingId + '"  class="table table-striped text-center align-middle" style="max-width: 500px; margin: auto;">';
                propertyHTML += '<tr><td colspan="2"  class="p-2">';
                propertyHTML += '<img src="images/replace_booking_icon.webp" id="property_image_' + bookingId + '" src="" class="img-fluid rounded" alt="Property Image" style="width: 100%; max-width: 430px; height: 370px; object-fit: cover;" /></td><tr>';
                propertyHTML += '<tr><td>New Property Price_:</td><td>₹ <span id="new_property_price_div_' + bookingId + '" style="padding: 10px; flex: 1;">0</td></tr>';
                propertyHTML += '<tr><td>Paid Amount:</td><td>- ₹ <span id="paid_amount_price_div_' + bookingId + '" style="padding: 10px; flex: 1;">' + prevPaidAmount + '</td></tr>';
                propertyHTML += '<tr><td>Old Booking Remaining Amount:</td><td>+ ₹ <span id="remaining_amount_price_div_' + bookingId + '" style="padding: 10px; flex: 1;">' + oldBookingRemainingAmount + '</td></tr>';
                propertyHTML += '<tr><td>Discount Applied:</td><td>- ₹ <span id="discount_applied_div_' + bookingId + '" style="padding: 10px; flex: 1;">' + discountApplied + '</td></tr>';
                propertyHTML += '<tr><td>Cashback Used:</td><td>- ₹ <span id="cashback_used_div_' + bookingId + '" style="padding: 10px; flex: 1;">' + cashBackused + '</td></tr>';
                //propertyHTML += '<tr><td>Additional Discount:</td><td>₹ <input type="number"  id="additional_discount_div_'+ bookingId + '" style="padding: 10px; flex: 1; width: 100px; text-align: right;" value="0" disabled onkeyup="calculateFinalAmount(this.value, '+bookingId+')" /></td></tr>';
                propertyHTML += '<tr><td>Balance To be paid:</td><td>₹ <span id="balance_amount_div_' + bookingId + '" style="padding: 10px; flex: 1;">0</td></tr>';

                propertyHTML += '<tr><td colspan="2"><input type="button" class="btn btn-link btn-primary" id="replace_button_' + bookingId + '" role="button" onClick="replaceBookingWithNewProperty(' + bookingId + ')" value="Replace" disabled></td></tr>';

                propertyHTML += '</table>';
                propertyHTML += '</div>';
                propertyHTML += '</div>';

                propertyHTML += '<input type="hidden" id="property_weekend_night_price_' + bookingId + '" style="padding: 10px 0 0 10px;" value="0" />\
                                <input type="hidden" id="property_weekend_price_'+ bookingId + '" style="padding: 10px 0 0 10px;" value="0" />\
                                <input type="hidden" id="owner_morning_prices_'+ bookingId + '" style="padding: 10px 0 0 10px;" value="0" />\
                                <input type="hidden" id="owner_night_prices_'+ bookingId + '" style="padding: 10px 0 0 10px;" value="0" />\
                                <input type="hidden" id="owner_weekday_prices_'+ bookingId + '" style="padding: 10px 0 0 10px;" value="0" />\
                                <input type="hidden" id="owner_weekend_night_price_'+ bookingId + '" style="padding: 10px 0 0 10px;" value="0" />\
                                <input type="hidden" id="owner_weekend_prices_'+ bookingId + '" style="padding: 10px 0 0 10px;" value="0" />\
                                <input type="hidden" id="customer_morning_prices_'+ bookingId + '" style="padding: 10px 0 0 10px;" value="0" />\
                                <input type="hidden" id="customer_night_prices_'+ bookingId + '" style="padding: 10px 0 0 10px;" value="0" />\
                                <input type="hidden" id="owner_price_for_new_booking_'+ bookingId + '" style="padding: 10px 0 0 10px;" value="0" />\
                                <input type="hidden" id="property_price_'+ bookingId + '" style="padding: 10px 0 0 10px;" value="0" />\
                                <input type="hidden" id="weekday_evening_price_' + bookingId + '" style="padding: 10px 0 0 10px;" value="0" />\
                                ';

                propertyHTML += '</div>';
                propertyHTML += '</div>';
                swal({
                    html: propertyHTML,
                    title: "Replace Property For BK-" + bookingId,
                    showCloseButton: false,
                    showCancelButton: false,
                    showConfirmButton: false
                });
            }
        }
    });
}

function calculateFinalAmount(discountValue, bookingId) {

    var finalBalanceAmount = $('#balance_amount_div_' + bookingId).html();

    var originalBalance = parseInt($('#balance_amount_div_' + bookingId).attr('original-final-balance')) || 0;

    if (parseInt(discountValue) > parseInt(finalBalanceAmount)) {
        $('#balance_amount_div_' + bookingId).html(parseInt(originalBalance));
        return;
    } else if ((discountValue.trim() == 0) || (discountValue.trim() == '')) {
        $('#balance_amount_div_' + bookingId).html(parseInt(originalBalance));
        return;
    } else {
        $('#balance_amount_div_' + bookingId).html(parseInt(originalBalance) - parseInt(discountValue));
        return;
    }

}

function replaceBookingWithNewProperty(bookingId) {
    var userPhone = $.trim(window.localStorage.getItem("tboo_user_phone"));
    var userAuthorization = window.localStorage.getItem('tboo_' + userPhone + "_token");
    var userRoleId = window.localStorage.getItem('tboo_' + userPhone + "_roleid");
    var userDetails = window.localStorage.getItem('tboo_' + userPhone + "_details");
    var parseDetails = JSON.parse(userDetails);
    var appUserId = parseDetails['id'];

    var propertyId = $('#new_property_id_' + bookingId).val();
    var bookingPrice = $('#new_property_price_div_' + bookingId).html();
    var remainingAmount = $('#balance_amount_div_' + bookingId).html();;
    var ownerPrice = $('#owner_price_for_new_booking_' + bookingId).val();

    var jsonPostData = JSON.stringify({ 'property_id': propertyId, 'booking_price': bookingPrice, 'booking_remaining_amount': remainingAmount, 'owner_booking_price': ownerPrice });

    $.ajax({
        headers: {
            Accept: "application/json",
            Authorization: userAuthorization
        },
        type: "PUT",
        dataType: 'json',
        crossDomain: true,
        contentType: 'application/json',
        url: APP_URL + '/admin/replace-booking?booking_id=' + bookingId,
        data: jsonPostData,
        success: function (response) {
            $('#reason_' + bookingId).val('');
            $('#status_changes_div_' + bookingId).hide();
            swal({
                title: "Property Replaced Successfully",
                text: "New Booking Id is " + response.new_booking_id,
                timer: 2000,
                type: "success",
                showConfirmButton: false
            });
            getBookingsByStatus(defaultCityInRegion);
            return false;
        }
    });
}

function getPropertyPriceList(bookingId, propertyId) {
    var userPhone = $.trim(window.localStorage.getItem("tboo_user_phone"));
    var userAuthorization = window.localStorage.getItem('tboo_' + userPhone + "_token");
    var userDetails = window.localStorage.getItem('tboo_' + userPhone + "_details");
    var parseDetails = JSON.parse(userDetails);

    $('#replace_button_' + bookingId).prop('disabled', true);

    if (propertyId > 0) {

        var searchStartDate = $('#booking_startdate_div_' + bookingId).val().replace("T", " ");
        var searchEndDate = $('#booking_enddate_div_' + bookingId).val().replace("T", " ");

        var bookingDays = parseInt($('#booking_hours_' + bookingId).val() / 23);
        bookingDays = (bookingDays == 0) ? 1 : bookingDays;
        console.log(bookingDays);

        $.ajax({
            headers: {
                Accept: "application/json",
                Authorization: userAuthorization
            },
            type: "GET",
            dataType: 'json',
            crossDomain: true,
            contentType: 'application/json',
            url: APP_URL + '/admin/property-data?property_id=' + propertyId,
            data: {},
            success: function (response) {
                if (response.status == "success") {

                    $('#property_image_' + bookingId).attr('src', response.results[0].property_front_view);
                    $('#property_weekend_night_price_' + bookingId).val(response.results[0].property_weekend_night_price);
                    $('#property_weekend_price_' + bookingId).val(response.results[0].property_weekend_price);
                    $('#weekday_evening_price_' + bookingId).val(response.results[0].weekday_evening_price);
                    $('#owner_morning_prices_' + bookingId).val(response.results[0].owner_morning_prices);
                    $('#owner_night_prices_' + bookingId).val(response.results[0].owner_night_prices);
                    $('#owner_weekday_prices_' + bookingId).val(response.results[0].owner_weekday_prices);
                    $('#owner_weekend_night_price_' + bookingId).val(response.results[0].owner_weekend_night_price);
                    $('#owner_weekend_prices_' + bookingId).val(response.results[0].owner_weekend_prices);
                    $('#customer_morning_prices_' + bookingId).val(response.results[0].customer_morning_prices);
                    $('#customer_night_prices_' + bookingId).val(response.results[0].customer_night_prices);
                    $('#property_price_' + bookingId).val(response.results[0].property_price);

                    var finalPrices = getPricesBasedOnDateRanges(bookingId);
                    console.log(finalPrices, "finalPrices - finalPrices");

                    var ownerPropertyPrice = $('#owner_price_for_new_booking_' + bookingId).val(finalPrices.owner_price);
                    var customerPaidAmount = $('#paid_amount_price_div_' + bookingId).html();

                    var previousPropertyPrice = $('#booking_price_' + bookingId).html();
                    var currentPropertyPrice = (finalPrices.property_price * bookingDays);

                    var userRemainingAmount = parseInt(currentPropertyPrice) - parseInt(previousPropertyPrice);
                    console.log(currentPropertyPrice + "===" + previousPropertyPrice + "=" + userRemainingAmount);
                    console.log(parseInt($('#remaining_amount_' + bookingId).html()));
                    var finalBalanceAmountTobePaid = (parseInt(userRemainingAmount) + parseInt($('#remaining_amount_' + bookingId).html()));
                    finalBalanceAmountTobePaid = (finalBalanceAmountTobePaid > 0) ? finalBalanceAmountTobePaid : 0;

                    $('#balance_amount_div_' + bookingId).html(finalBalanceAmountTobePaid);
                    $('#balance_amount_div_' + bookingId).attr('original-final-balance', finalBalanceAmountTobePaid);

                    var discountApplied = $('#booking_discount_applied_' + bookingId).val();
                    var cashBackused = $('#booking_cashback_used_' + bookingId).val();

                    $('#new_property_price_div_' + bookingId).html(currentPropertyPrice);

                    $('#additional_discount_div_' + bookingId).prop('disabled', false);

                    if ((parseInt($('#new_property_price_div_' + bookingId).html()) > 0) && (parseInt($('#balance_amount_div_' + bookingId).html()) > 0)) {
                        $('#replace_button_' + bookingId).prop('disabled', false);
                    } else {
                        $('#replace_button_' + bookingId).prop('disabled', true);
                    }
                }
            }
        });
    } else {
        $('#replace_button_' + bookingId).prop('disabled', true);
        $('#additional_discount_div_' + bookingId).prop('disabled', true);
        $('#additional_discount_div_' + bookingId).val(0);
        $('#new_property_price_div_' + bookingId).html(0);
        $('#balance_amount_div_' + bookingId).html(0);
        $('#property_image_' + bookingId).attr('src', 'images/replace_booking_icon.webp');
    }

}

function getPricesBasedOnDateRanges_new(bookingId) {
    const startDateStr = $('#booking_startdate_div_' + bookingId).val().replace("T", " ");
    const endDateStr = $('#booking_enddate_div_' + bookingId).val().replace("T", " ");

    const propertyPrices = {
        weekend_night: parseFloat($('#property_weekend_night_price_' + bookingId).val()) || 0,
        weekend: parseFloat($('#property_weekend_price_' + bookingId).val()) || 0
    };

    const ownerPrices = {
        morning: parseFloat($('#owner_morning_prices_' + bookingId).val()) || 0,
        night: parseFloat($('#owner_night_prices_' + bookingId).val()) || 0,
        weekday: parseFloat($('#owner_weekday_prices_' + bookingId).val()) || 0,
        weekend_night: parseFloat($('#owner_weekend_night_price_' + bookingId).val()) || 0,
        weekend: parseFloat($('#owner_weekend_prices_' + bookingId).val()) || 0
    };

    const customerPrices = {
        morning: parseFloat($('#customer_morning_prices_' + bookingId).val()) || 0,
        night: parseFloat($('#customer_night_prices_' + bookingId).val()) || 0
    };

    const startDate = new Date(startDateStr);
    const endDate = new Date(endDateStr);
    const durationHours = Math.abs(endDate - startDate) / (1000 * 60 * 60);

    const isWeekend = (d) => d === 0 || d === 6;
    const isWeekday = (d) => !isWeekend(d);

    let tempStart = new Date(startDate);
    let result = {
        customer_price: 0,
        owner_price: 0,
        property_price: 0,
        type: ""
    };

    while (tempStart < endDate) {
        const day = tempStart.getDay();
        const hour = tempStart.getHours();
        const isWkend = isWeekend(day);
        const isWday = isWeekday(day);
        let slot = null;

        const tempEnd = new Date(tempStart.getTime());
        tempEnd.setDate(tempEnd.getDate() + 1);
        tempEnd.setHours(10, 0, 0, 0);

        const hoursToNext = (tempEnd - tempStart) / (1000 * 60 * 60);

        // Full Day slot
        if (hour >= 11 && hour <= 15 && hoursToNext >= 20 && tempEnd <= endDate) {
            slot = {
                type: isWkend ? "Weekend Full Day" : "Weekday Full Day",
                customer_price: customerPrices.morning,
                owner_price: isWkend ? ownerPrices.weekend : ownerPrices.weekday,
                property_price: propertyPrices.weekend
            };
            tempStart = new Date(tempEnd);
        }
        // Morning Slot: 9AM to 8PM
        else if (hour >= 8 && hour <= 10 && tempStart.getDate() === endDate.getDate() && endDate.getHours() >= 18 && endDate.getHours() <= 20 && durationHours <= 12) {
            slot = {
                type: isWkend ? "Weekend Morning" : "Weekday Morning",
                customer_price: customerPrices.morning,
                owner_price: isWkend ? ownerPrices.weekend : ownerPrices.morning,
                property_price: propertyPrices.weekend
            };
            tempStart.setHours(20, 0, 0, 0);
        }
        // Night Slot: 9PM to 9AM
        else if (hour >= 20 && hour <= 22) {
            const nextMorning = new Date(tempStart.getTime());
            nextMorning.setDate(tempStart.getDate() + 1);
            nextMorning.setHours(9, 0, 0, 0);

            if (nextMorning <= endDate && (nextMorning - tempStart) / (1000 * 60 * 60) <= 12) {
                slot = {
                    type: isWkend ? "Weekend Night" : "Weekday Night",
                    customer_price: customerPrices.night,
                    owner_price: isWkend ? ownerPrices.weekend_night : ownerPrices.night,
                    property_price: propertyPrices.weekend_night
                };
                tempStart = new Date(nextMorning);
            } else {
                break;
            }
        } else {
            break; // unhandled time range
        }

        if (slot) {
            result.customer_price += parseFloat(slot.customer_price || 0);
            result.owner_price += parseFloat(slot.owner_price || 0);
            result.property_price += parseFloat(slot.property_price || 0);
            result.type += (result.type ? " + " : "") + slot.type;
        } else {
            break;
        }
    }

    if (!result.type) {
        result.type = "No Matching Slot";
    }

    console.log(result);
    return result;
}


function getPricesBasedOnDateRanges_working_earlie(bookingId) {
    var startDateStr = $('#booking_startdate_div_' + bookingId).val().replace("T", " ");
    var endDateStr = $('#booking_enddate_div_' + bookingId).val().replace("T", " ");

    console.log(startDateStr + " === " + endDateStr);

    const propertyPrices = {
        weekend_night: $('#property_weekend_night_price_' + bookingId).val(),
        weekend: $('#property_weekend_price_' + bookingId).val()
    };

    const ownerPrices = {
        morning: $('#owner_morning_prices_' + bookingId).val(),
        night: $('#owner_night_prices_' + bookingId).val(),
        weekday: $('#owner_weekday_prices_' + bookingId).val(),
        weekend_night: $('#owner_weekend_night_price_' + bookingId).val(),
        weekend: $('#owner_weekend_prices_' + bookingId).val()
    };

    const customerPrices = {
        morning: $('#customer_morning_prices_' + bookingId).val(),
        night: $('#customer_night_prices_' + bookingId).val()
    };

    const startDate = new Date(startDateStr);
    const endDate = new Date(endDateStr);

    const startDay = startDate.getDay(); // 0 (Sun) - 6 (Sat)
    const startHour = startDate.getHours();
    const endHour = endDate.getHours();

    const isWeekend = (day) => day === 0 || day === 6;
    const isWeekday = (day) => !isWeekend(day);

    const durationHours = Math.abs(endDate - startDate) / (1000 * 60 * 60);

    let result = {
        customer_price: 0,
        owner_price: 0,
        property_price: 0,
        type: "No Matching Slot"
    };

    // Weekend Full Day (flexible): 12PM±3h to 10AM next day, 20–24 hrs duration
    if (
        isWeekend(startDay) &&
        startHour >= 11 && startHour <= 15 &&
        durationHours >= 20 && durationHours <= 24
    ) {
        result = {
            customer_price: customerPrices.morning,
            owner_price: ownerPrices.weekend,
            property_price: propertyPrices.weekend,
            type: "Weekend Full Day"
        };
    }
    // Weekend Night (8PM–10PM to next day 6–9AM, 8–12 hrs)
    else if (
        isWeekend(startDay) &&
        startHour >= 20 && startHour <= 22 &&
        endHour >= 6 && endHour <= 9 &&
        durationHours >= 8 && durationHours <= 12
    ) {
        result = {
            customer_price: customerPrices.night,
            owner_price: ownerPrices.weekend_night,
            property_price: propertyPrices.weekend_night,
            type: "Weekend Night"
        };
    }
    // Weekday Full Day
    else if (
        isWeekday(startDay) &&
        startHour >= 11 && startHour <= 13 &&
        durationHours >= 20 && durationHours <= 24
    ) {
        result = {
            customer_price: customerPrices.morning,
            owner_price: ownerPrices.weekday,
            property_price: propertyPrices.weekend, // fallback
            type: "Weekday Full Day"
        };
    }
    // Weekday Morning (9AM to 8PM)
    else if (
        isWeekday(startDay) &&
        startHour >= 8 && startHour <= 10 &&
        endHour >= 18 && endHour <= 20 &&
        durationHours >= 8 && durationHours <= 12
    ) {
        result = {
            customer_price: customerPrices.morning,
            owner_price: ownerPrices.morning,
            property_price: propertyPrices.weekend,
            type: "Weekday Morning"
        };
    }
    // Weekday Night (9PM to 8AM next day)
    else if (
        isWeekday(startDay) &&
        startHour >= 20 && startHour <= 22 &&
        endHour >= 6 && endHour <= 9 &&
        durationHours >= 8 && durationHours <= 12
    ) {
        result = {
            customer_price: customerPrices.night,
            owner_price: ownerPrices.night,
            property_price: propertyPrices.weekend_night,
            type: "Weekday Night"
        };
    }
    // Weekend Morning/Daytime (9AM to 8PM same day)
    else if (
        isWeekend(startDay) &&
        startDate.toDateString() === endDate.toDateString() &&
        startHour >= 8 && startHour <= 10 &&
        endHour >= 18 && endHour <= 20 &&
        durationHours >= 8 && durationHours <= 12
    ) {
        result = {
            customer_price: customerPrices.morning,
            owner_price: ownerPrices.weekend,
            property_price: propertyPrices.weekend,
            type: "Weekend Morning"
        };
    }
    // NEW: Weekday Multi-Day Full (more than 1 full day)
    else if (
        isWeekday(startDay) &&
        startHour >= 11 && startHour <= 13 &&
        durationHours > 24
    ) {
        result = {
            customer_price: customerPrices.morning,
            owner_price: ownerPrices.weekday,
            property_price: propertyPrices.weekend,
            type: "Weekday Multi-Day Full"
        };
    }
    // NEW: Weekend Multi-Day Full (more than 1 full day)
    else if (
        isWeekend(startDay) &&
        startHour >= 11 && startHour <= 15 &&
        durationHours > 24
    ) {
        result = {
            customer_price: customerPrices.morning,
            owner_price: ownerPrices.weekend,
            property_price: propertyPrices.weekend,
            type: "Weekend Multi-Day Full"
        };
    }

    console.log(result);
    return result;
}

function getPricesBasedOnDateRanges(bookingId) {
    var startDateStr = $('#booking_startdate_div_' + bookingId).val().replace("T", " ");
    var endDateStr = $('#booking_enddate_div_' + bookingId).val().replace("T", " ");

    console.log("Start:", startDateStr, " End:", endDateStr);

    const propertyPrices = {
        weekend_night: $('#property_weekend_night_price_' + bookingId).val(),
        weekend: $('#property_weekend_price_' + bookingId).val(),
        weekday: $('#property_price_' + bookingId).val(),
        morning: $('#customer_morning_prices_' + bookingId).val(),
        night: $('#customer_night_prices_' + bookingId).val(),
        evening: $('#weekday_evening_price_' + bookingId).val(),
    };

    const ownerPrices = {
        morning: $('#owner_morning_prices_' + bookingId).val(),
        night: $('#owner_night_prices_' + bookingId).val(),
        weekday: $('#owner_weekday_prices_' + bookingId).val(),
        weekend_night: $('#owner_weekend_night_price_' + bookingId).val(),
        weekend: $('#owner_weekend_prices_' + bookingId).val(),
        evening: $('#weekday_evening_price_' + bookingId).val(),
    };

    const customerPrices = {
        morning: $('#customer_morning_prices_' + bookingId).val(),
        night: $('#customer_night_prices_' + bookingId).val(),
        weekend_night: $('#property_weekend_night_price_' + bookingId).val(),
        weekend: $('#property_weekend_price_' + bookingId).val(),
        weekday: $('#property_price_' + bookingId).val(),
        evening: $('#weekday_evening_price_' + bookingId).val(),

    };

    const startDate = new Date(startDateStr);
    const endDate = new Date(endDateStr);

    const startDay = startDate.getDay(); // 0 = Sun, 6 = Sat
    const startHour = startDate.getHours();
    const endHour = endDate.getHours();

    const isWeekend = (day) => day === 0 || day === 6;
    const isWeekday = (day) => !isWeekend(day);

    const durationHours = Math.abs(endDate - startDate) / (1000 * 60 * 60);

    let result = {
        customer_price: 0,
        owner_price: 0,
        property_price: 0,
        type: "No Matching Slot"
    };

    console.log("isWeekday:", isWeekday(startDay), " startHour:", startHour, " endHour:", endHour, " durationHours:", durationHours);

    // Weekend Full Day
    if (
        isWeekend(startDay) &&
        startHour >= 11 && startHour <= 15 &&
        durationHours >= 20 && durationHours <= 24
    ) {
        result = {
            customer_price: customerPrices.weekend,
            owner_price: ownerPrices.weekend,
            property_price: propertyPrices.weekend,
            type: "Weekend Full Day"
        };
    }
    // Weekend Night
    else if (
        isWeekend(startDay) &&
        startHour >= 20 && startHour <= 22 &&
        endHour >= 6 && endHour <= 9 &&
        durationHours >= 8 && durationHours <= 12
    ) {
        result = {
            customer_price: customerPrices.night,
            owner_price: ownerPrices.weekend_night,
            property_price: propertyPrices.weekend_night,
            type: "Weekend Night"
        };
    }
    //Weeekday evening
    else if (
        startHour == 18 && 
        endHour <= 16 &&
        durationHours >= 20 && durationHours <= 25
    ) {
        result = {
            customer_price: propertyPrices.evening,
            owner_price: propertyPrices.evening,
            property_price: propertyPrices.evening,
            // property_price: propertyPrices.evening,
            type: "Weeekday evening"
        };
    }
    // Weekday Full Day
    else if (
        isWeekday(startDay) &&
        startHour >= 11 && startHour <= 13 &&
        durationHours >= 20 && durationHours <= 24
    ) {
        result = {
            customer_price: customerPrices.weekday,
            owner_price: ownerPrices.weekday,
            property_price: propertyPrices.weekday,
            type: "Weekday Full Day"
        };
    }
    // Weekday Morning
    else if (
        isWeekday(startDay) &&
        startDate.toDateString() === endDate.toDateString() &&
        startHour >= 8 && startHour <= 10 &&
        endHour >= 18 && endHour <= 20 &&
        durationHours >= 8 && durationHours <= 12
    ) {
        result = {
            customer_price: customerPrices.morning,
            owner_price: ownerPrices.morning,
            property_price: propertyPrices.morning,
            type: "Weekday Morning"
        };
    }
    // Weekday Night
    else if (
        isWeekday(startDay) &&
        startHour >= 20 && startHour <= 22 &&
        endHour >= 6 && endHour <= 9 &&
        durationHours >= 8 && durationHours <= 12
    ) {
        result = {
            customer_price: customerPrices.night,
            owner_price: ownerPrices.night,
            property_price: propertyPrices.night,
            type: "Weekday Night"
        };
    }
    // Weekend Morning
    else if (
        isWeekend(startDay) &&
        startDate.toDateString() === endDate.toDateString() &&
        startHour >= 8 && startHour <= 10 &&
        endHour >= 18 && endHour <= 20 &&
        durationHours >= 8 && durationHours <= 12
    ) {
        result = {
            customer_price: customerPrices.morning,
            owner_price: ownerPrices.weekend,
            property_price: propertyPrices.weekend,
            type: "Weekend Morning"
        };
    }
    // Weekday Multi-Day Full
    else if (
        isWeekday(startDay) &&
        startHour >= 11 && startHour <= 13 &&
        durationHours > 24
    ) {
        result = {
            customer_price: customerPrices.weekday,
            owner_price: ownerPrices.weekday,
            property_price: propertyPrices.weekday,
            type: "Weekday Multi-Day Full"
        };
    }
    // Weekend Multi-Day Full
    else if (
        isWeekend(startDay) &&
        startHour >= 11 && startHour <= 15 &&
        durationHours > 24
    ) {
        result = {
            customer_price: customerPrices.weekend,
            owner_price: ownerPrices.weekend,
            property_price: propertyPrices.weekend,
            type: "Weekend Multi-Day Full"
        };
    }
    // Catch-all: Any booking longer than 24hrs should not return "No Matching Slot"
    else if (durationHours > 24) {
        result = {
            customer_price: customerPrices.weekday,
            owner_price: ownerPrices.weekday,
            property_price: propertyPrices.weekday,
            type: "Multi-Day Default"
        };
    }

    console.log("Matched Slot:", result);
    return result;
}


function getPricesBasedOnDateRanges_22Sept2025(bookingId) {
    var startDateStr = $('#booking_startdate_div_' + bookingId).val().replace("T", " ");
    var endDateStr = $('#booking_enddate_div_' + bookingId).val().replace("T", " ");

    console.log(startDateStr + " === " + endDateStr);

    const propertyPrices = {
        weekend_night: $('#property_weekend_night_price_' + bookingId).val(),
        weekend: $('#property_weekend_price_' + bookingId).val(),
        weekday: $('#property_price_' + bookingId).val()
    };

    const ownerPrices = {
        morning: $('#owner_morning_prices_' + bookingId).val(),
        night: $('#owner_night_prices_' + bookingId).val(),
        weekday: $('#owner_weekday_prices_' + bookingId).val(),
        weekend_night: $('#owner_weekend_night_price_' + bookingId).val(),
        weekend: $('#owner_weekend_prices_' + bookingId).val()
    };

    const customerPrices = {
        morning: $('#customer_morning_prices_' + bookingId).val(),
        night: $('#customer_night_prices_' + bookingId).val(),
        weekend_night: $('#property_weekend_night_price_' + bookingId).val(),
        weekend: $('#property_weekend_price_' + bookingId).val(),
        weekday: $('#property_price_' + bookingId).val()
    };

    const startDate = new Date(startDateStr);
    const endDate = new Date(endDateStr);

    const startDay = startDate.getDay(); // 0 (Sun) - 6 (Sat)
    const startHour = startDate.getHours();
    const endHour = endDate.getHours();

    const isWeekend = (day) => day === 0 || day === 6;
    const isWeekday = (day) => !isWeekend(day);

    const durationHours = Math.abs(endDate - startDate) / (1000 * 60 * 60);

    let result = {
        customer_price: 0,
        owner_price: 0,
        property_price: 0,
        type: "No Matching Slot"
    };

    console.log(isWeekday(startDay) + "=== startHour" + "====" + startHour + "=== endHour" + "===" + endHour + "=== durationHours" + "=== " + durationHours);

    // Weekend Full Day: Start between 11AM–3PM, duration 20–24hrs, ends next day by 10AM
    if (
        isWeekend(startDay) &&
        startHour >= 11 && startHour <= 15 &&
        durationHours >= 20 && durationHours <= 24
    ) {
        result = {
            customer_price: customerPrices.morning,
            owner_price: ownerPrices.weekend,
            property_price: customerPrices.weekend,
            type: "Weekend Full Day"
        };
    }
    // Weekend Night: Start between 8PM–10PM, end next day between 6AM–9AM, duration 8–12hrs
    else if (
        isWeekend(startDay) &&
        startHour >= 20 && startHour <= 22 &&
        endHour >= 6 && endHour <= 9 &&
        durationHours >= 8 && durationHours <= 12
    ) {
        result = {
            customer_price: customerPrices.night,
            owner_price: ownerPrices.weekend_night,
            property_price: customerPrices.weekend_night,
            type: "Weekend Night"
        };
    }
    // Weekday Full Day: Start between 11AM–1PM, duration 20–24hrs, ends next day by 10AM
    else if (
        isWeekday(startDay) &&
        startHour >= 11 && startHour <= 13 &&
        durationHours >= 20 && durationHours <= 24
    ) {
        result = {
            customer_price: customerPrices.morning,
            owner_price: ownerPrices.weekday,
            property_price: customerPrices.weekend, // fallback used
            type: "Weekday Full Day"
        };
    }
    // Weekday Morning: Start 8AM–10AM, end 6PM–8PM, same day, 8–12hrs duration
    else if (
        isWeekday(startDay) &&
        startHour >= 8 && startHour <= 10 &&
        endHour >= 18 && endHour <= 20 &&
        durationHours >= 8 && durationHours <= 12
    ) {
        result = {
            customer_price: customerPrices.morning,
            owner_price: ownerPrices.morning,
            property_price: customerPrices.weekday, // fallback used
            type: "Weekday Morning"
        };
    }
    // Weekday Night: Start 8PM–10PM, end next day 6AM–9AM, 8–12hrs duration
    else if (
        isWeekday(startDay) &&
        startHour >= 20 && startHour <= 22 &&
        endHour >= 6 && endHour <= 9 &&
        durationHours >= 8 && durationHours <= 12
    ) {
        result = {
            customer_price: customerPrices.night,
            owner_price: ownerPrices.night,
            property_price: customerPrices.night, // fallback used
            type: "Weekday Night"
        };
        console.log(result, 'result in Weekday Night');

    }
    // Weekend Morning: Start 8AM–10AM, end 6PM–8PM, same day, 8–12hrs duration
    else if (
        isWeekend(startDay) &&
        startDate.toDateString() === endDate.toDateString() &&
        startHour >= 8 && startHour <= 10 &&
        endHour >= 18 && endHour <= 20 &&
        durationHours >= 8 && durationHours <= 12
    ) {
        result = {
            customer_price: customerPrices.morning,
            owner_price: ownerPrices.weekend,
            property_price: customerPrices.weekend,
            type: "Weekend Morning"
        };
    }
    // Weekday Multi-Day Full: Start 11AM–1PM, duration > 24hrs
    else if (
        isWeekday(startDay) &&
        startHour >= 11 && startHour <= 13 &&
        durationHours > 24
    ) {
        result = {
            customer_price: customerPrices.morning,
            owner_price: ownerPrices.weekday,
            property_price: customerPrices.weekend, // fallback used
            type: "Weekday Multi-Day Full"
        };
    }
    // Weekend Multi-Day Full: Start 11AM–3PM, duration > 24hrs
    else if (
        isWeekend(startDay) &&
        startHour >= 11 && startHour <= 15 &&
        durationHours > 24
    ) {
        result = {
            customer_price: customerPrices.morning,
            owner_price: ownerPrices.weekend,
            property_price: customerPrices.weekend,
            type: "Weekend Multi-Day Full"
        };
    }

    console.log(result);
    return result;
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
                $('#status_changes_div_' + bookingId).hide();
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
    if (search_by == 'property_name') {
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
    var search_by = ($.trim(window.localStorage.getItem("search_by")) == 'property_name') ? 'property_id' : $.trim(window.localStorage.getItem("search_by"));
    var search_value = $.trim(window.localStorage.getItem("search_value"));

    console.log($('#all_regions').val());
    var extraParam = '';
    if ($('#all_regions').val() != "") {
        extraParam = '&property_region=' + $('#all_regions').val();
    }

    // $('#search_by').val(search_by);

    // if (search_by == 'property_name') {
    //     $('#search_value').hide();
    //     $('#search_by_farmhouse').show();
    //     getAllApprovedProperties(search_value);
    // } else {
    //     $('#search_value').val(search_value);
    // }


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
        url: APP_URL + '/admin/search-data?' + search_by + "=" + search_value + extraParam,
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
                            var personCount = '';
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
                                                        <a href="booking_details.html?booking_id='+ btoa(value.booking_id) + '" target="_blank"><img src="' + value.farmhouse_front_view + '" alt="image" class="total-img img-fluid"></a>\
                                                    </div>\
                                                    <div class="col-xl-10 col-lg-10 col-8">\
                                                        <div class="row">\
                                                            <a href="booking_details.html?booking_id='+ btoa(value.booking_id) + '" target="_blank">\
                                                                <div class="col-xl-8 col-lg-8 col-12 paddlefttop">\
                                                                    <h5><strong>Booking Id: ' + value.booking_id + '</strong></h5>\
                                                                    <p><b>'+ capitalizeTheFirstLetterSOfEachWordWithSeperatorUnderScore(value.property_name) + ' (Dozzy - ' + value.property_id + ')</b></p>\
                                                                    <p><b>'+ value.property_region + '</b></p>\
                                                                    <p><b>Customer Number: : </b>'+ value.customer_user_phone + '</p>\
                                                                    <p><b>Customer Alternate Number: </b>'+ user_alternate_number + '</p>\
                                                                    <p><b>Partner Number: </b>'+ value.property_alternate_number + '</p>\
                                                                    <p><b>Watchman Number: </b>'+ value.property_watch_man_number + '</p>\
                                                                    <p><b>Manager Number: </b>'+ value.property_managed_by + '</p>\
                                                                    <p><b>Farmhouse Location: </b><br />'+ value.geo_location + '&nbsp;&nbsp;<button style="border: 1px solid red; border-radius: 10px; padding: 2px; width: 100px;" onClick="openPropertyLocationInMap(' + value.geo_latitude + ', ' + value.geo_longitude + ')">View Map</button></p>\
                                                                </div>\
                                                            </a>\
                                                            <div class="paddlefttop">\
                                                                <div class="reject-list2">\
                                                                    <p>'+ booking_start_date.substring(0, 12) + '' + convert24HourTo12Hour(booking_start_date.substring(12)) + ' <span class="space-bottom">' + value.booking_hours + ' Hours</span> ' + booking_end_date.substring(0, 12) + '' + convert24HourTo12Hour(booking_end_date.substring(12)) + '</p>\
                                                                    <!-- <p style="font-size: 18px;">Booking Status : </p> -->\
                                                                </div>\
                                                            </div>\
                                                        </div>\
                                                        Wallet Points Used: <span id="cashback_used_'+ value.booking_id + '">' + value.cashback_used + '</span><br />\
                                                        Cleaning Amount:  ₹ <span id="cleaning_amount_'+ value.booking_id + '">' + value.cleaning_amount + '</span><br />\
                                                        Total Booking Amount: ₹ <span id="booking_price_'+ value.booking_id + '">' + value.booking_price + '</span><br />\
                                                    Paid Amount:  ₹ <span id="paid_amount_'+ value.booking_id + '">' + value.amount_tobe_paid_for_ui + '</span><br />\
                                                        Remaining Amount:  ₹ <span id="remaining_amount_'+ value.booking_id + '">' + value.booking_remaining_amount + '</span><br />\
                                                        <p style="font-size: 18px; text-align: center;">Booking Status : <b>'+ capitalizeTheFirstLetterSOfEachWordWithSeperatorUnderScore(value.booking_status) + '</b></p>\
                                                        <br /><b>Booking Add-Ons:</b><hr />'+ bookingAddOnsHTML + '\
                                                    </div>\
                                                        <input type="hidden" id="booking_startdate_div_'+ value.booking_id + '" style="padding: 10px 0 0 10px; display:block;" value="' + value.booking_start_date + '">\
                                                        <input type="hidden" id="booking_enddate_div_'+ value.booking_id + '" style="padding: 10px 0 0 10px; display:block;" value="' + value.booking_end_date + '">\
                                                        <input type="hidden" id="booking_cashback_used_'+ value.booking_id + '" style="padding: 10px 0 0 10px; display:block;" value="' + value.cashback_used + '">\
                                                        <input type="hidden" id="booking_discount_applied_'+ value.booking_id + '" style="padding: 10px 0 0 10px; display:block;" value="' + value.discount_applied + '">\
                                                        <input type="hidden" id="booking_hours_'+ value.booking_id + '" style="padding: 10px 0 0 10px; display:block;" value="' + value.booking_hours + '">\
                                                    <br /><br />\
                                                    <div style="text-align: right; '+ showCancelButton + '">\
                                                        <b>Actions:</b> <select id="change_status1_'+ value.booking_id + '" style="width: 150px; height: 30px; display:none;" >\
                                                            <option value="select">Select Status</option>\
                                                            <option value="canceled">Cancel Booking</option>\
                                                        </select>';

                    if ((value.booking_status == 'booked') || (value.booking_status == 'property_not_available')) {
                        farmhouse_status_items += '&nbsp;&nbsp;<img alt="Replace Booking" title="Replace Booking" src="images/replace.png" id="replace_status_' + value.booking_id + '"  style="height: 20px; width: 20px; cursor:pointer;" onClick="showAvailablePropertiesForReplace(' + value.booking_id + ');"/>&nbsp;&nbsp;';
                    }

                    farmhouse_status_items += '<img alt="Cancel Booking" title="Cancel Booking" src="images/cancel_button.webp" id="change_status_' + value.booking_id + '"  style="height: 30px; width: 30px; cursor:pointer;" onClick="showBookingReasonBox(' + value.booking_id + ');"/><br />\
                                                        <div id="status_changes_div_'+ value.booking_id + '" style="padding: 10px 0 0 10px; display:none;">\
                                                        <textarea id="reason_'+ value.booking_id + '" cols="30" rows="3" placeholder="Enter Reason"></textarea><br />\
                                                            <span style="color: red; display:none;" id="status_error_'+ value.booking_id + '">Please Enter Reason.</span>\
                                                            <input type="button" name="select_status" value="Save" onClick="submitReasonWithStatus('+ value.booking_id + ', \'canceled\');"/>\
                                                        </div>';

                    farmhouse_status_items += '</div>\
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

function searchByFarmHouseName(divId) {
    var keyword = $('#search_value').val().toLowerCase();
    //$('#farmhouse_status_items > div').each(function () {
    $('#' + divId + ' > div').each(function () {
        var text = $(this).text().toLowerCase();
        if (text.indexOf(keyword) > -1) {
            $(this).show();
        } else {
            $(this).hide();
        }
    });

    $('#pending_approvals_for_admin > div').each(function () {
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
                    $('#region_wise_count').html(response.results.length);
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
                                var personCount = '';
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
                                                                <p><b>'+ capitalizeTheFirstLetterSOfEachWordWithSeperatorUnderScore(value.property_name) + ' (Dozzy - ' + value.property_id + ')</b></p>\
                                                                <p><b>'+ value.property_region + '</b></p>\
                                                                <p><b>Customer Number: </b>'+ value.customer_number + '</p>\
                                                                <p><b>Customer Alternate Number: </b>'+ user_alternate_number + '</p>\
                                                                <p><b>Partner Number: </b>'+ value.property_alternate_number + '</p>\
                                                                <p><b>Watchman Number: </b>'+ value.property_watch_man_number + '</p>\
                                                                <p><b>Manager Number: </b>'+ value.property_managed_by + '</p>\
                                                                <p><b>Farmhouse Location: </b><br />'+ value.geo_location + '&nbsp;&nbsp;<button style="border: 1px solid red; border-radius: 10px; padding: 2px; width: 100px;" onClick="openPropertyLocationInMap(' + value.geo_latitude + ', ' + value.geo_longitude + ')">View Map</button></p>\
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

function getUnPaidBookings() {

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
        url: APP_URL + '/admin/unpaid-bookings',
        data: {},
        success: function (response) {

            $('#unpaid_bookings_list').html('');
            if (response.status == "success") {
                console.log(response.results);
                $('#unpaid_bookings_count').html(0);
                if (response.results.length > 0) {
                    $('#unpaid_bookings_count').html(response.count);
                    var unpaid_bookings_list = '';
                    $.each(response.results, function (key, value) {

                        var booking_start_date = splitDateTime(value.booking_start_date).slice(0, -3);
                        var booking_end_date = splitDateTime(value.booking_new_extend_end_date).slice(0, -3);
                        var user_alternate_number = ((value.customer_alternate_phone !== null) && (value.customer_alternate_phone !== undefined) && (value.customer_alternate_phone !== 'undefined')) ? value.customer_alternate_phone : 'N/A';

                        var bookingAddOns = '';
                        var bookingAddOnsHTML = '';
                        if (value.booking_addons_json !== '') {

                            bookingAddOns = JSON.parse(value.booking_addons_json);
                            $.each(bookingAddOns, function (addon_name, addon_price) {
                                var personCount = '';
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
                        unpaid_bookings_list += '<div class="col-xl-12">\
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
                                                                <p><b>'+ capitalizeTheFirstLetterSOfEachWordWithSeperatorUnderScore(value.property_name) + ' (Dozzy - ' + value.property_id + ')</b></p>\
                                                                <p><b>'+ value.property_region + '</b></p>\
                                                                <p><b>Customer Number: </b>'+ value.customer_number + '</p>\
                                                                <p><b>Customer Alternate Number: </b>'+ user_alternate_number + '</p>\
                                                                <p><b>Partner Number: </b>'+ value.property_alternate_number + '</p>\
                                                                <p><b>Watchman Number: </b>'+ value.property_watch_man_number + '</p>\
                                                                <p><b>Manager Number: </b>'+ value.property_managed_by + '</p>\
                                                                <p><b>Farmhouse Location: </b><br />'+ value.geo_location + '&nbsp;&nbsp;<button style="border: 1px solid red; border-radius: 10px; padding: 2px; width: 100px;" onClick="openPropertyLocationInMap(' + value.geo_latitude + ', ' + value.geo_longitude + ')">View Map</button></p>\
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

                    $('#unpaid_bookings_list').html(unpaid_bookings_list);
                } else {
                    $('#unpaid_bookings_list').html("<span style='text-align: center; font-size: 15px;color: red; font-weight: bold;'>NO DATA FOUND</span>");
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
            $('#bkdetails_fh_name').html(response.property_details[0].property_name);
            $('#bk_details_fh_location').html(response.property_details[0].geo_location + "<br /> Area Name: " + response.property_details[0].area_name);
            $('#bkdetails_partner_number').html(response.owner_phone);
            $('#bkdetails_alternate_number').html(response.property_details[0].property_alternate_number);
            $('#bkdetails_watchman_number').html(response.property_details[0].property_watch_man_number);


            $('#bkdetails_booking_status').html(capitalizeTheFirstLetterSOfEachWordWithSeperatorUnderScore(response.booking_details.booking_status));
            var booking_start_date = splitDateTime(response.booking_details.booking_start_date).slice(0, -3);
            var booking_end_date = splitDateTime(response.booking_details.booking_new_extend_end_date).slice(0, -3);

            $('#bkdetails_fh_booking_start_date').html(booking_start_date.substring(0, 12) + '' + convert24HourTo12Hour(booking_start_date.substring(12)));
            $('#bkdetails_fh_booking_end_date').html(booking_end_date.substring(0, 12) + '' + convert24HourTo12Hour(booking_end_date.substring(12)));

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
                $('#aadhar_api_returned_dob').html((!response.customer_profile.user_dob) ? 'N/A' : response.customer_profile.user_dob);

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

            var booking_sum_amount_1 = (booking_sum_amount - response.booking_details.discount_applied - response.booking_details.new_user_discount_applied - response.booking_details.cashback_used);
            $('#booking_sum_amount_1').html(booking_sum_amount_1);

            var booking_remaining_amount = (booking_sum_amount_1 - response.booking_details.amount_tobe_paid_for_ui);

            $('#booking_remaining_amount').html(booking_remaining_amount);


            $('#offline_amount_paid').html(response.booking_details.offline_amount_paid);
            $('#offline_amount_level').html(capitalizeTheFirstLetterSOfEachWordWithSeperatorUnderScore(response.booking_details.offline_amount_level));
            $('#offline_amount_reason').html(response.booking_details.offline_amount_reason);
            $('#discount_applied').html(response.booking_details.discount_applied - response.booking_details.new_user_discount_applied);
            $('#new_user_discount_applied').html(response.booking_details.new_user_discount_applied);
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
            // if (response.booking_details.guest_adhaar_details === null || response.booking_details.guest_adhaar_details === '' || (typeof response.booking_details.guest_adhaar_details === 'object' && Object.keys(response.booking_details.guest_adhaar_details).length === 0) || (Array.isArray(response.booking_details.guest_adhaar_details) && response.booking_details.guest_adhaar_details.length === 0)) {
            //     $('#booking_guest_aadhaars').html('<span style="color: red; font-size: 15px; font-weight: bold; margin: 10px;">Customer did not Uploaded Guest Aadhars</span>');
            // } else {
            //     var guestAadhaarDetails = $.parseJSON(response.booking_details.guest_adhaar_details);
            //     var guestAadhaarHTML = '';
            //     if (guestAadhaarDetails.length > 0) {
            //         $.each(guestAadhaarDetails, function (key, value) {
            //             guestAadhaarHTML += '<div class="col-lg-3">\
            //                                 <div class="row">\
            //                                     <div class="col-lg-12 col-sm-12 col-xs-12">\
            //                                         <div class="house-details" style="padding: 10px; font-size: 13px;">\
            //                                             Name: '+ value.aadhar_api_returned_name + '<br />\
            //                                             DOB: '+ value.aadhar_api_returned_dob + '<br />\
            //                                             Aadhaar Number: '+ value.aadhar_number + '<br />\
            //                                             Address: '+ value.address + '<br />\
            //                                             Profile Photo: <a style="padding: 5px; border-radius: 10px; border: 1px solid blue;" onClick="openImageInSwal(\'Guest Aadhar Image\', \'' + value.aadhar_image_url + '\')">View</a>\
            //                                         </div>\
            //                                     </div>\
            //                                 </div>\
            //                             </div>';
            //         });
            //     } else {
            //         guestAadhaarHTML = '<span style="color: red; font-size: 15px; font-weight: bold; margin: 10px;">Owner did not Uploaded Guest Aadhars</span>';
            //     }
            //     $('#booking_guest_aadhaars').html(guestAadhaarHTML);
            // }

            if (response.guest_users_profile.length == 0 || response.guest_users_profile === '' || (typeof response.guest_users_profile === 'object' && Object.keys(response.guest_users_profile).length === 0) || (Array.isArray(response.guest_users_profile) && response.guest_users_profile.length === 0)) {
                $('#booking_guest_aadhaars').html('<span style="color: red; font-size: 15px; font-weight: bold; margin: 10px;">Customer did not Upload Guest Aadhars</span>');
            } else {
                console.log(response.guest_users_profile);
                var guestAadhaarHTML = '';
                if (response.guest_users_profile.length > 0) {
                    $.each(response.guest_users_profile, function (key, value) {
                        guestAadhaarHTML += '<div class="col-lg-3">\
                                            <div class="row">\
                                                <div class="col-lg-12 col-sm-12 col-xs-12">\
                                                    <div class="house-details" style="padding: 10px; font-size: 13px; height: 130px;">\
                                                        <p>Name: '+ value.guest_name + '</p><br />\
                                                        <p>Aadhaar Number: '+ value.guest_aadhar_number + '</p><br />\
                                                        <p>Aadhaar Images: <a style="padding: 5px; border-radius: 10px; border: 1px solid blue; cursor: pointer;" onClick="openImageInSwal(\'Guest Front Aadhar Image\', \'' + value.guest_aadhar_front_url + '\')">View</a> &nbsp;&nbsp; <a style="padding: 5px; border-radius: 10px; border: 1px solid blue; cursor: pointer;" onClick="openImageInSwal(\'Guest Front Aadhar Image\', \'' + value.guest_aadhar_back_url + '\')">View</a></p>\
                                                    </div>\
                                                </div>\
                                            </div>\
                                        </div><hr />';
                    });
                } else {
                    guestAadhaarHTML = '<span style="color: red; font-size: 15px; font-weight: bold; margin: 10px;">Owner did not Upload Guest Aadhars</span>';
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
                $('#booking_addons').html('<tr><td colspan="3" style="text-align:center;"><font style="color: red;">NO AddOns Added for this Booking</font></td></tr>');
            } else {
                //if (response.booking_details.booking_addons_json != "") {
                var bookingAddOns = JSON.parse(response.booking_details.booking_addons_json);
                if (bookingAddOns.length > 0) {
                    var bookingAddOnsHTML = '';
                    $.each(bookingAddOns, function (addon_name, addon_price) {

                        var razorpayOrderId = ((addon_price.razorpay_order_id !== null) && (addon_price.razorpay_order_id !== undefined) && (addon_price.razorpay_order_id !== 'undefined')) ? addon_price.razorpay_order_id : "N/A";

                        var personCount = '';
                        if (addon_price.attribute_name == 'addon_extra_person') {
                            personCount = ' (Count: ' + addon_price.count + ')';
                            bookingAddOnsHTML += "<tr><td>" + capitalizeTheFirstLetterSOfEachWordWithSeperatorUnderScore(addon_price.attribute_name.replace('addon_', '')) + "</td><td> ₹ " + addon_price.attribute_value + personCount + "</td><td>" + razorpayOrderId + "</td></tr>";
                        } else {
                            bookingAddOnsHTML += "<tr><td>" + capitalizeTheFirstLetterSOfEachWordWithSeperatorUnderScore(addon_price.attribute_name.replace('addon_', '')) + "</td><td> ₹ " + addon_price.attribute_value + "</td><td>" + razorpayOrderId + "</td></tr>";
                        }
                    });
                    $('#booking_addons').html(bookingAddOnsHTML);
                }
            }

            if ($.isEmptyObject(response.payment_details)) {
                $('#booking_payment_details').html('<font style="color: red;">NO Payment Details for this Booking</font>');
            } else {
                //if (response.booking_details.booking_payment_details_json != "") {
                //var bookingAddOns = JSON.parse(response.booking_details.booking_addons_json);
                if (response.payment_details.length > 0) {
                    var bookingPaymentDetailsHTML = '';
                    $.each(response.payment_details, function (pd_key, pd_value) {

                        var bookingAmountScreenshotURL = JSON.parse(pd_value.booking_amount_screenshot_url);
                        console.log(bookingAmountScreenshotURL);
                        screenshotURLHTML = '';
                        $.each(bookingAmountScreenshotURL, function (thisScreenKey, thisScreenValue) {
                            screenshotURLHTML += '<a style="cursor:pointer; border-radius: 10px; border: 1px solid blue; padding: 10px;" class="myImgModal"  onClick="openImageInSwal(\'Payment Screenshot\', \'' + thisScreenValue + '\');" >View</a>&nbsp;';
                        })

                        bookingPaymentDetailsHTML += "<tr><td style='text-align: center;'><a style='color: #647cf5;' target='_blank' href='booking_details.html?booking_id=" + btoa(pd_value.booking_id) + "'><b>BK - " + pd_value.booking_id + "</b></a></td><td style='text-align: center;'> ₹ " + pd_value.booking_amount_paid + "</td><td style='text-align: center;'>" + pd_value.razorpay_order_id + "</td><td style='text-align: center;'>" + screenshotURLHTML + "</td><td style='text-align: center;'> ₹ " + pd_value.offline_amount_paid + "</td><td>" + capitalizeTheFirstLetterSOfEachWordWithSeperatorUnderScore(pd_value.offline_amount_level) + "</td></tr>";
                    });
                    $('#booking_payment_details').html(bookingPaymentDetailsHTML);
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
        setTimeout(function () {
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
    var coupon_start_date = $('#influencer_start_date').val() + " 00:00:00";
    var coupon_end_date = $('#influencer_end_date').val() + " 23:59:59";
    var coupon_amount = $('#influencer_amount').val();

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
                    setTimeout(function () {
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
        url: APP_URL + '/admin/influencer-data?app_user_id=' + parseDetails["id"] + '&influencer_id=' + influencerId,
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
            setTimeout(function () {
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
                if (response.results.length > 0) {
                    $.each(response.results, function (key, value) {

                        if ($.fn.DataTable.isDataTable('#datatable-add-influencer')) {
                            $('#datatable-add-influencer').DataTable().destroy();
                        }
                        $('#datatable-add-influencer').DataTable({
                            ordering: false // Disable sorting globally
                        });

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
                                            <td><a style="cursor: pointer; border: 2px solid #000000; padding: 10px; border-radius: 10px;" onClick="'+ editParams + '" >Edit</a> &nbsp;&nbsp;<a style="cursor: pointer; border: 2px solid #000000; padding: 10px; border-radius: 10px;" onClick="deleteInfluencer(' + value.id + ')">Delete</a>\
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
    $('#add_new_influencer').attr("onclick", "addSubmitNewInfluencer(" + influencer_id + ")");
    $('html, body').animate({ scrollTop: 0 }, 'slow');
}

function validateRevenueSearchParams() {
    var selected_month = $('#selected_month').val();
    var selected_year = $('#selected_year').val();
    if ((selected_month != "") && (selected_year != "")) {
        $('#generate_button').prop('disabled', false);
    } else {
        $('#generate_button').prop('disabled', true);
    }
}

function getInfluencersAnalytics(searchby = 0) {
    var userPhone = $.trim(window.localStorage.getItem("tboo_user_phone"));
    var userAuthorization = window.localStorage.getItem('tboo_' + userPhone + "_token");
    var userDetails = window.localStorage.getItem('tboo_' + userPhone + "_details");
    var parseDetails = JSON.parse(userDetails);

    var applyFilters = '';
    var search_date_by = '';
    if (searchby == 1) {
        selected_month = $('#selected_month').val();
        selected_year = $('#selected_year').val();
        applyFilters = '?month=' + selected_month + "&year" + selected_year;
    }

    $.ajax({
        headers: {
            Accept: "application/json",
            Authorization: userAuthorization
        },
        type: "GET",
        dataType: 'json',
        crossDomain: true,
        contentType: 'application/json',
        url: APP_URL + '/admin/influencer-analytics' + applyFilters,
        data: {},
        success: function (response) {
            if (response.status == "success") {

                console.log(response.results);
                var influencerAnalyticsHTML = '';
                if (response.results.length > 0) {
                    var serialNumber = 1;

                    if ($.fn.DataTable.isDataTable('#datatable-influencer-analytics')) {
                        $('#datatable-influencer-analytics').DataTable().destroy();
                    }
                    $('#datatable-influencer-analytics').DataTable({
                        ordering: false // Disable sorting globally
                    });

                    $.each(response.results, function (key, value) {

                        var coupon_start_date = splitDateTime(value.coupon_start_date).slice(0, -3);
                        var coupon_end_date = splitDateTime(value.coupon_end_date).slice(0, -3);

                        influencerAnalyticsHTML += '<tr id="influencerAnalyticsHTML_' + serialNumber + '">\
                                            <td class="text-center"><b>' + serialNumber + '</b></td>\
                                            <td>'+ capitalizeTheFirstLetterSOfEachWordWithSeperatorUnderScore(value.influencer_name) + '</td>\
                                            <td>'+ value.influencer_code + '</td>\
                                            <td class="text-center">'+ coupon_start_date.substring(0, 12) + ' 00:00 AM</td>\
                                            <td class="text-center">'+ coupon_end_date.substring(0, 12) + ' 12:59 PM</td>\
                                            <td class="text-center">₹ '+ value.coupon_amount + '</td>\
                                            <td class="text-center">₹ '+ value.total_amount.toLocaleString('en-IN', { currency: 'INR' }) + '</td>\
                                            <td class="text-center">'+ value.total_bookings + '</td>\
                                        </tr > ';
                        serialNumber++;
                    });
                } else {
                    influencerAnalyticsHTML = '<tr style="text-align: center;"><td colspan="8">No Data Found. Try again later..!</td></tr>'
                }

                $('#this_influencer_analytics').html(influencerAnalyticsHTML);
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
/* End of Influencers Script*/

function checkValidCustomerNumber() {
    var customerNumber = $('#customer_number').val();
    var userPhone = $.trim(window.localStorage.getItem("tboo_user_phone"));
    var userAuthorization = window.localStorage.getItem('tboo_' + userPhone + "_token");
    var userDetails = window.localStorage.getItem('tboo_' + userPhone + "_details");
    var parseDetails = JSON.parse(userDetails);

    $('#user_points_history_table').hide();

    $.ajax({
        headers: {
            Accept: "application/json",
            Authorization: userAuthorization
        },
        type: "GET",
        dataType: 'json',
        crossDomain: true,
        contentType: 'application/json',
        url: APP_URL + '/admin/is-user-exists?user_phone=' + customerNumber,
        data: {},
        success: function (response) {
            if (response.app_user_id > 0) {
                $('#search_customer_id').val(response.app_user_id);
                $('#customer_number_not_exists').show();
                $('#customer_number_not_exists').css('color', 'green').html("Customer Number Exists to Add points")
                $('.add_customer_points').prop("disabled", false);

                if (response.user_points_history.length > 0) {
                    $('#user_points_history_table').show();
                    if ($.fn.DataTable.isDataTable('#datatable-add-points')) {
                        $('#datatable-add-points').DataTable().destroy();
                    }
                    $('#datatable-add-points').DataTable({
                        ordering: false // Disable sorting globally
                    });
                    var userPointsHistoryHTML = '';
                    $.each(response.user_points_history, function (key, value) {
                        var points_added_on = splitDateTime(value.created_on).slice(0, -3);
                        userPointsHistoryHTML += '<tr id="influencer_id_tr_' + key + '">\
                                            <td>'+ (key + 1) + '</td>\
                                            <td>'+ value.points_title + '</td>\
                                            <td>'+ value.points_description + '</td>\
                                            <td>'+ value.points_amount + '</td>\
                                            <td> '+ capitalizeTheFirstLetterSOfEachWordWithSeperatorUnderScore(value.points_type) + "ed on " + points_added_on.substring(0, 12) + ' ' + convert24HourTo12Hour(points_added_on.substring(12)) + ' from ' + capitalizeTheFirstLetterSOfEachWordWithSeperatorUnderScore(value.points_added_from) + '</td>\
                                        </tr > ';
                    });
                    console.log(userPointsHistoryHTML);
                    $('#this_user_points_list').html(userPointsHistoryHTML);
                } else {
                    $('#this_user_points_list').html("<span style='text-align: center; font-size: 15px;color: red; font-weight: bold;'>NO DATA FOUND</span>");
                }
            } else {
                $('#user_points_history_table').hide();
                $('#search_customer_id').val(0);
                $('#customer_number_not_exists').show();
                $('#customer_number_not_exists').css('color', 'red').html("Invaild Customer Number. Try Again.")
                $('.add_customer_points').prop("disabled", true);
                return;
            }
        }
    });
}

function searchCustomerPoints() {

}

function addCustomerPoints() {
    var userPhone = $.trim(window.localStorage.getItem("tboo_user_phone"));
    var userAuthorization = window.localStorage.getItem('tboo_' + userPhone + "_token");
    var userRoleId = window.localStorage.getItem('tboo_' + userPhone + "_roleid");
    var userDetails = window.localStorage.getItem('tboo_' + userPhone + "_details");
    var parseDetails = JSON.parse(userDetails);
    var appUserId = parseDetails['id'];

    var search_customer_id = $('#search_customer_id').val();
    var total_points = $('#total_points').val();
    var points_reason = $('#points_reason').val();

    if ((search_customer_id > 0) && (total_points > 0) && (points_reason.trim() != '')) {
        $.ajax({
            headers: {
                Accept: "application/json",
                Authorization: userAuthorization
            },
            type: "POST",
            dataType: 'json',
            crossDomain: true,
            contentType: 'application/json',
            url: APP_URL + '/admin/add-user-points',
            data: JSON.stringify({ 'app_user_id': search_customer_id, 'points': total_points, 'reason': points_reason.trim() }),
            success: function (response) {
                if (response.status == "success") {
                    swal({
                        title: "Points Added Successfully",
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
    } else {
        swal({
            title: "Invalid Details.",
            text: "For Customer Number or Points or Reason.",
            timer: 2000,
            type: "error",
            showConfirmButton: false
        });
        return false;
    }
}

function loadPointsHistoryTable() {
     var userPhone = $.trim(window.localStorage.getItem("tboo_user_phone"));
    var userAuthorization = window.localStorage.getItem('tboo_' + userPhone + "_token");
    $.ajax({
        url: `${APP_URL}/admin/recent-added-points-history`,
        method: "GET",
        cache: true,
        headers: {
            "Accept": "*/*",
            "Authorization": userAuthorization
        }
    }).done(function (res) {
        // Fallback checks for response format
        let rows = [];
        if (res && res.status === "success" && Array.isArray(res.results)) {
            rows = res.results;
        } else if (Array.isArray(res)) {
            rows = res;
        }

        $("#pointsHistoryTable").DataTable({
            destroy: true,
            data: rows,
            paging: true,
            searching: true,
            ordering: true,
            info: true,
            responsive: true,
            pageLength: 10,
            dom: '<"row mb-2"<"col-sm-6"B><"col-sm-6 text-end"f>>rt<"row mt-3"<"col-sm-6"i><"col-sm-6 text-end"p>>',
            buttons: [
                { extend: 'csv', className: 'dt-button' },
                { extend: 'print', className: 'dt-button' }
            ],
            columns: [
                {
                    data: null,
                    className: "text-center",
                    render: function (data, type, row, meta) {
                        return `<span style="color: #64748b; font-weight: 500;">${meta.row + 1}</span>`;
                    }
                },
                {
                    data: "user_phone",
                    render: function (data) {
                        return data ? `<span style="font-weight: 500; color: #0f172a;">${data}</span>` : '<span style="color: #94a3b8;">-</span>';
                    }
                },
                {
                    data: "created_on",
                    render: function (data) {
                        return data ? `<span style="font-weight: 500; color: #0f172a;">${data}</span>` : '<span style="color: #94a3b8;">-</span>';
                    }
                },
                {
                    data: "points_title",
                    render: function (data) {
                        return data ? `<span style="font-weight: 500; text-transform: capitalize;">${data}</span>` : '<span style="color: #94a3b8;">-</span>';
                    }
                },
                {
                    data: "points_description",
                    render: function (data) {
                        return data ? `<span style="color: #475569; word-break: break-word;">${data}</span>` : '<span style="color: #94a3b8;">-</span>';
                    }
                },
                {
                    data: "points_amount",
                    className: "text-end",
                    render: function (data, type, row) {
                        const amount = Number(data || 0).toLocaleString('en-IN');
                        const isDebit = String(row.points_type || '').toLowerCase() === 'deduct';
                        const prefix = isDebit ? '-' : '+';
                        const color = isDebit ? '#dc2626' : '#059669';

                        return `<span style="font-weight: 600; color: ${color};">${prefix}${amount}</span>`;
                    }
                },
                {
                    data: "points_type",
                    className: "text-center",
                    render: function (data) {
                        const type = (data || '').toLowerCase();
                        const isAdd = type === 'add';
                        const bg = isAdd ? '#ecfdf5' : '#fef2f2';
                        const color = isAdd ? '#047857' : '#b91c1c';
                        const border = isAdd ? '#a7f3d0' : '#fecaca';

                        return `<span style="background:${bg}; color:${color}; border: 1px solid ${border}; padding: 3px 8px; border-radius: 4px; font-weight: 600; font-size: 11px; text-transform: uppercase; letter-spacing: 0.3px;">${data || '-'}</span>`;
                    }
                }
            ],
            language: {
                emptyTable: "No points history available",
                zeroRecords: "No matching records found"
            }
        });
    }).fail(function () {
        $("#pointsHistoryTable tbody").html('<tr><td colspan="6" class="text-center text-danger py-4">Failed to load points history.</td></tr>');
    });
}
