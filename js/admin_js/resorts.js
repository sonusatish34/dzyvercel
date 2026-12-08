var filenameWithoutExtension = '';

function escapeVillaBenefitText(value) {
    return String(value)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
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
                var complimentaryBenefits = response.results.property_data.complimentary_benefits;
                if (complimentaryBenefits === null || complimentaryBenefits === undefined || complimentaryBenefits === '') {
                    complimentaryBenefits = response.results.complimentary_benefits;
                }
                var complimentaryBenefitsHTML = '';

                if (complimentaryBenefits !== null && complimentaryBenefits !== undefined && complimentaryBenefits !== '') {
                    var benefitsData = complimentaryBenefits;
                    if (typeof benefitsData === 'string') {
                        try {
                            benefitsData = JSON.parse(benefitsData);
                        } catch (parseError) {
                            console.warn('Unable to parse villa complimentary benefits; displaying the original value.', parseError);
                        }
                    }

                    var benefitsList = '';
                    if (benefitsData && typeof benefitsData === 'object' && !Array.isArray(benefitsData)) {
                        var benefitDetails = benefitsData.restrictions || benefitsData;
                        if (typeof benefitDetails === 'string') {
                            try {
                                benefitDetails = JSON.parse(benefitDetails);
                            } catch (parseError) {
                                console.warn('Unable to parse villa complimentary benefit restrictions; displaying the original value.', parseError);
                            }
                        }
                        if (benefitDetails && typeof benefitDetails === 'object' && !Array.isArray(benefitDetails)) {
                            $.each(benefitDetails, function (benefitName, benefitValue) {
                                var displayValue = (benefitValue && typeof benefitValue === 'object') ? JSON.stringify(benefitValue) : benefitValue;
                                if (displayValue === true) {
                                    displayValue = 'Yes';
                                } else if (displayValue === false) {
                                    displayValue = 'No';
                                } else if (typeof displayValue === 'string' && displayValue.toLowerCase() === 'yes') {
                                    displayValue = 'Yes';
                                } else if (typeof displayValue === 'string' && displayValue.toLowerCase() === 'no') {
                                    displayValue = 'No';
                                }
                                benefitsList += '<span class="villa-benefit-chip"><span>' + escapeVillaBenefitText(benefitName) + '</span><strong>' + escapeVillaBenefitText(displayValue) + '</strong></span>';
                            });
                        } else if (benefitDetails !== null && benefitDetails !== undefined && benefitDetails !== '') {
                            benefitsList = '<span class="villa-benefit-chip"><span>Details</span><strong>' + escapeVillaBenefitText(benefitDetails) + '</strong></span>';
                        }
                    } else {
                        benefitsList = '<span class="villa-benefit-chip"><span>Details</span><strong>' + escapeVillaBenefitText(benefitsData) + '</strong></span>';
                    }

                    if (benefitsList) {
                        complimentaryBenefitsHTML = '<div class="villa-benefits-row"><div class="villa-panel"><h6 class="villa-panel-title">Complimentary Benefits</h6><div class="villa-benefits-list">' + benefitsList + '</div></div></div>';
                    }
                }

                var propertyDetailsHTML = `
                <div class="accordion-body text-muted btf-16 villa-approval-body">
                    <div class="row g-3 mb-3">
                        <div class="col-12 col-md-6 col-xl-3">
                            <div class="villa-panel">
                                <div id="pending_approals_carousel_controls_${divIdKey}" class="carousel" data-bs-ride="carousel">
                                    <div class="carousel-inner" role="listbox" id="property_images_${divIdKey}"></div>
                                    <a class="carousel-control-prev" href="#pending_approals_carousel_controls_${divIdKey}" role="button" data-bs-slide="prev">
                                        <span class="carousel-control-prev-icon" aria-hidden="true"></span>
                                        <span class="sr-only">Previous</span>
                                    </a>
                                    <a class="carousel-control-next" href="#pending_approals_carousel_controls_${divIdKey}" role="button" data-bs-slide="next">
                                        <span class="carousel-control-next-icon" aria-hidden="true"></span>
                                        <span class="sr-only">Next</span>
                                    </a>
                                </div>
                                <p class="villa-panel-title mt-2">Villa Images</p>
                            </div>
                        </div>

                        <div class="col-12 col-md-6 col-xl-3">
                            <div class="villa-panel">
                                <h6 class="villa-panel-title">Amenities &amp; Games</h6>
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

                        <div class="col-12 col-md-6 col-xl-3">
                            <div class="villa-panel">
                                <h6 class="villa-panel-title">Villa Location</h6>
                                <p>${property_location}</p>
                            </div>
                        </div>

                        <div class="col-12 col-md-6 col-xl-3">
                            <div class="villa-panel">
                                <h6 class="villa-panel-title">Owner Profile</h6>
                                <p>Partner Number: ${response.results.property_data.owner_number}</p>
                                <p>Alternative Number: ${response.results.property_data.property_alternate_number}</p>
                                <p>Watchman Number: ${response.results.property_data.property_watch_man_number}</p>
                                <a href="javascript:void(0)" data-bs-toggle="modal" data-bs-target=".bs-example-modal-sm">
                                    <span class="image-title">View Proofs &rsaquo;</span>
                                </a>
                                <p class="mt-2 mb-0">Villa Sq. Yards: ${property_sq_yrds}</p>
                            </div>
                        </div>
                    </div>

                    ${complimentaryBenefitsHTML}

                    <div class="row g-3 mb-3">
                        <div class="col-12 col-lg-4">
                            <div class="villa-panel">
                                <h6 class="villa-panel-title">Approval Assignment</h6>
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

                        <div class="col-12 col-lg-8">
                            <div class="villa-panel">
                                <h6 class="villa-panel-title">Social Links</h6>
                                <div class="row g-2">
                                    <div class="col-12 col-md-6">
                                        <label class="villa-panel-title" for="youtube_video_url_${propertyId}">YouTube Video Link</label>
                                        <input type="text" class="form-control" id="youtube_video_url_${propertyId}" placeholder="Enter video link" />
                                    </div>
                                    <div class="col-12 col-md-6">
                                        <label class="villa-panel-title" for="insta_video_url_${propertyId}">Instagram Video Link</label>
                                        <input type="text" class="form-control" id="insta_video_url_${propertyId}" placeholder="Enter Instagram link" />
                                    </div>
                                    
                                </div>
                            </div>
                        </div>
                    </div>

                    <div class="row g-3 mb-3">
                        <div class="col-12 col-xl-4">
                            <div class="villa-panel villa-addon-panel">
                                <h6 class="villa-panel-title">Add-Ons</h6>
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

                        <div class="col-12 col-xl-4">
                            <div class="villa-panel villa-price-panel">
                                <h6 class="villa-panel-title">Customer Prices</h6>
                                <div>
                                    <div class="villa-price-row">
                                        <input type="text" id="weekday_prices_${propertyId}" value="0"  class="form-control" maxlength="5" style="width: 25%;" />
                                        <span class="owner-details" style="text-align: left; font-size: 11px;">for Weekday</span>
                                        <input type="text" id="weekend_prices_${propertyId}" value="0"  class="form-control" maxlength="5" style="width: 25%;" />
                                        <span class="owner-details" style="text-align: left; font-size: 11px;">for Weekend</span>
                                    </div>
                                    <div class="villa-price-row">
                                        <input type="text" id="customer_morning_prices_${propertyId}" value="0"  class="form-control" maxlength="5"  style="width: 25%;" />
                                        <span class="owner-details" style="text-align: left; font-size: 11px;">for Morning</span>
                                        <input type="text" id="customer_night_prices_${propertyId}" value="0"  class="form-control" maxlength="5" style="width: 25%;" />
                                        <span class="owner-details" style="text-align: left; font-size: 11px;">for Night</span>
                                    </div>
                                    <div class="villa-price-row">
                                        <input type="text" id="customer_weekend_night_prices_${propertyId}" value="0"  class="form-control" maxlength="5" style="width: 25%;" />
                                        <span class="owner-details" style="text-align: left; font-size: 11px;">Weekend Night</span>
                                        <input type="text" id="weekend_midday_price_${propertyId}" value="0"  class="form-control" maxlength="5" style="width: 25%;" />
                                        <span class="owner-details" style="text-align: left; font-size: 11px;">Weekend Mid Day <br />(3pm to 1pm)</span>
                                    </div>
                                    <div class="villa-price-row">
                                        <input type="text" id="weekday_midday_price_${propertyId}" value="0"  class="form-control" maxlength="5" style="width: 25%;" />
                                        <span class="owner-details" style="text-align: left; font-size: 11px;">Weekday Mid Day <br />(3pm to 1pm)</span>
                                        <input type="text" id="weekday_evening_price_${propertyId}" value="0"  class="form-control" maxlength="5" style="width: 25%;" />
                                        <span class="owner-details" style="text-align: left; font-size: 11px;">Weekend Evening<br />(6pm to 4pm)</span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div class="col-12 col-xl-4">
                            <div class="villa-panel villa-price-panel">
                                <h6 class="villa-panel-title">Owner Prices</h6>
                                <div>
                                    <div class="villa-price-row">
                                        <input type="text" id="owner_fullday_prices_${propertyId}" value="0"  class="form-control" maxlength="5" style="width: 25%;" />
                                        <span class="owner-details" style="text-align: left; font-size: 11px;">for Weekday</span>
                                        <input type="text" id="owner_weekend_prices_${propertyId}" value="0"  class="form-control" maxlength="5" style="width: 25%;" />
                                        <span class="owner-details" style="text-align: left; font-size: 11px;">for Weekend</span>
                                    </div>
                                    <div class="villa-price-row">
                                        <input type="text" id="owner_morning_prices_${propertyId}" value="0"  class="form-control" maxlength="5" style="width: 25%;" />
                                        <span class="owner-details" style="text-align: left; font-size: 11px;">for Morning</span>
                                        <input type="text" id="owner_night_prices_${propertyId}" value="0"  class="form-control" maxlength="5" style="width: 25%;" />
                                        <span class="owner-details" style="text-align: left; font-size: 11px;">for Night</span>
                                    </div>
                                    <div class="villa-price-row">
                                        <input type="text" id="owner_weekend_night_prices_${propertyId}" value="0"  class="form-control" maxlength="5" style="width: 25%;" />
                                        <span class="owner-details" style="text-align: left; font-size: 11px;">Weekend Night</span>
                                        <input type="text" id="owner_weekend_midday_price_${propertyId}" value="0"  class="form-control" maxlength="5" style="width: 25%;" />
                                        <span class="owner-details" style="text-align: left; font-size: 11px;">Weekend Mid Day <br />(3pm to 1pm)</span>
                                    </div>
                                    <div class="villa-price-row">
                                        <input type="text" id="owner_weekday_midday_price_${propertyId}" value="0"  class="form-control" maxlength="5" style="width: 25%;" />
                                        <span class="owner-details" style="text-align: left; font-size: 11px;">Weekday Mid Day <br />(3pm to 1pm)</span>
                                        <input type="text" id="owner_weekday_evening_price_${propertyId}" value="0"  class="form-control" maxlength="5" style="width: 25%;" />
                                        <span class="owner-details" style="text-align: left; font-size: 11px;">Weekend Evening <br />(6pm to 4pm)</span>
                                    </div>
                                    <div class="col-12 col-md-6">
                                        <label class="villa-panel-title" for="owner_per_${propertyId}">Owner Percentage</label>
                                        <input type="text" class="form-control" id="owner_per_${propertyId}" placeholder="Enter Owner percentage" />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div class="villa-approval-actions">
                            <button class="btn btn-link"
                                    style="background-color:#fff; border: 1px solid #dfe2e9; color:#333;"
                                    onClick="openPopupForNotes(${propertyId}, 'rejected')">
                                Reject
                            </button>
                            <button class="btn btn-info bt-color"
                                    style="color:#fff;"
                                    onClick="changePropertyStatus(${propertyId}, 'approved')">
                                Approve
                            </button>
                    </div>
                    <div class="text-end">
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
    var owner_per = $('#owner_per_' + property_id).val();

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
                data: JSON.stringify({ 'property_id': property_id, 'status': property_status, 'property_price': weekday_prices, 'property_weekend_price': weekend_prices, 'customer_morning_prices': customer_morning_prices, 'customer_night_prices': customer_night_prices, 'property_weekend_night_price': customer_weekend_night_prices, 'owner_weekday_prices': owner_weekday_prices, 'owner_weekend_prices': owner_weekend_prices, 'owner_morning_prices': owner_morning_prices, 'owner_night_prices': owner_night_prices, 'owner_weekend_night_price': owner_weekend_night_price, 'addons': addons, 'video_link': "", 'insta_video_link': insta_video_url, 'youtube_video_link': youtube_video_url, 'weekend_midday_price': weekend_midday_price, 'weekday_midday_price': weekday_midday_price, 'weekday_evening_price': weekday_evening_price, 'owner_weekend_midday_price': owner_weekend_midday_price, 'owner_weekday_midday_price': owner_weekday_midday_price, 'owner_weekday_evening_price': owner_weekday_evening_price,'owner_percentage':owner_per }),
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
                            getAllPendingVillas()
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
$(document).ready(function () {
    var regex = /[.,\s]/g;
    var url = window.location.pathname;
    var filename = url.substring(url.lastIndexOf('/') + 1);
    var final_filename = (filename.split("_").pop());
    var extension = final_filename.split('.').pop();
    filenameWithoutExtension = filename.slice(0, -extension.length).replace(regex, '');

     if (filenameWithoutExtension == 'pending-resorts-approvals') {
            getAllPendingVillas();
    }
    console.log(filenameWithoutExtension,"filenameWithoutExtension");
    
    

    function getAllPendingVillas() {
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
        url: APP_URL + '/admin/pending-approvals?status=in_progress&program_id=2&approval_user_id=' + approval_user_id,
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

})

 