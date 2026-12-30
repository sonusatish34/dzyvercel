var filenameWithoutExtension = '';

function searchVillaApprovalsByName() {
    var keyword = $.trim($('#search_value').val()).toLowerCase();
    var $container = $('#pending_approvals_for_admin');
    var visibleCount = 0;

    $container.find('.accordion-item').each(function () {
        var $item = $(this);
        var villaName = String($item.data('search-name') || '').toLowerCase();
        var propertyId = String($item.data('property-id') || '').toLowerCase();
        var matches = keyword === '' || villaName.indexOf(keyword) > -1 || propertyId.indexOf(keyword) > -1;

        $item.toggle(matches);
        if (matches) {
            visibleCount++;
        }
    });

    $('#pending_villa_search_empty').remove();
    if (visibleCount === 0) {
        $container.after('<div id="pending_villa_search_empty" class="alert alert-light border text-center py-4 fw-semibold text-muted">No villas found for this search.</div>');
    }
}

function escapeVillaBenefitText(value) {
    return String(value)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}

function getValidVillaOwnerPercentage(value) {
    var percentage = parseFloat(value);
    return value !== '' && isFinite(percentage) && percentage > 0 && percentage <= 100 ? percentage : null;
}

function setupVillaOwnerPriceCalculation(propertyId) {
    var pricePairs = [
        ['weekday_prices_', 'owner_fullday_prices_'],
        ['weekend_prices_', 'owner_weekend_prices_'],
        ['customer_morning_prices_', 'owner_morning_prices_'],
        ['customer_night_prices_', 'owner_night_prices_'],
        ['customer_weekend_night_prices_', 'owner_weekend_night_prices_'],
        ['weekend_midday_price_', 'owner_weekend_midday_price_'],
        ['weekday_midday_price_', 'owner_weekday_midday_price_'],
        ['weekday_evening_price_', 'owner_weekday_evening_price_']
    ];

    function calculateOwnerPrices() {
        var percentage = getValidVillaOwnerPercentage($('#owner_per_' + propertyId).val());

        $.each(pricePairs, function (index, pair) {
            var $customerPrice = $('#' + pair[0] + propertyId);
            var $ownerPrice = $('#' + pair[1] + propertyId);
            var customerPriceValue = $customerPrice.val();
            var customerPrice = Number(customerPriceValue);

            if (percentage === null || customerPriceValue === '' || !isFinite(customerPrice) || customerPrice < 0) {
                $ownerPrice.val('');
                return;
            }

            $ownerPrice.val(Math.round(customerPrice * percentage / 100));
        });

        if (percentage !== null) {
            $('#owner_percentage_empty_' + propertyId).hide();
        }
    }

    $('#owner_per_' + propertyId).on('input change', calculateOwnerPrices);
    $.each(pricePairs, function (index, pair) {
        $('#' + pair[0] + propertyId).on('input change', calculateOwnerPrices);
    });
    calculateOwnerPrices();
}

var approvalVillaRoomPrices = {};
var approvalVillaRoomResponses = {};
var approvalVillaRoomRequests = {};

function escapeApprovalVillaRoomValue(value, fallback) {
    if (value === null || value === undefined || value === '') {
        value = fallback;
    }
    return escapeVillaBenefitText(value);
}

function parseApprovalVillaRoomPrices(value) {
    if (!value) {
        return {};
    }
    if (typeof value === 'object') {
        return value;
    }
    try {
        return JSON.parse(value);
    } catch (error) {
        console.warn('Unable to parse villa room prices; using empty prices.', error);
        return {};
    }
}

function toggleApprovalVillaRooms(propertyId) {
    var $container = $('#approval_villa_rooms_' + propertyId);
    if ($container.is(':visible')) {
        $container.slideUp(180);
        return;
    }

    $container.slideDown(180);
    if (!$container.data('loaded') && !$container.data('loading')) {
        loadApprovalVillaRooms(propertyId, false);
    }
}

function loadApprovalVillaRooms(propertyId, force) {
    var $container = $('#approval_villa_rooms_' + propertyId);
    if (!force && $container.data('loaded')) {
        return;
    }

    if (!force && approvalVillaRoomResponses[propertyId]) {
        displayApprovalVillaRooms(propertyId, approvalVillaRoomResponses[propertyId]);
        return;
    }

    if (!force && approvalVillaRoomRequests[propertyId]) {
        if ($container.length) {
            $container.data('loaded', false).data('loading', true)
                .html('<div class="text-muted small py-2">Loading rooms...</div>');
        }
        return;
    }

    if ($container.length) {
        $container.data('loaded', false).data('loading', true)
            .html('<div class="text-muted small py-2">Loading rooms...</div>');
    }
    var userPhone = $.trim(window.localStorage.getItem('tboo_user_phone'));
    var userAuthorization = window.localStorage.getItem('tboo_' + userPhone + '_token');

    approvalVillaRoomRequests[propertyId] = $.ajax({
        headers: {
            Accept: 'application/json',
            Authorization: userAuthorization
        },
        type: 'GET',
        dataType: 'json',
        crossDomain: true,
        contentType: 'application/json',
        url: APP_URL + '/admin/room-details?property_id=' + encodeURIComponent(propertyId),
        success: function (response) {
            approvalVillaRoomResponses[propertyId] = response;
            displayApprovalVillaRooms(propertyId, response);
        },
        error: function (xhr) {
            var message = xhr.responseJSON && xhr.responseJSON.message ?
                xhr.responseJSON.message : 'Unable to load villa rooms. Please try again.';
            if ($container.length) {
                $container.html('<div class="alert alert-danger small mb-0">' +
                    escapeApprovalVillaRoomValue(message) + '</div>');
            }
        },
        complete: function () {
            delete approvalVillaRoomRequests[propertyId];
            if ($container.length) {
                $container.data('loading', false);
            }
        }
    });
}

function displayApprovalVillaRooms(propertyId, response) {
    var $container = $('#approval_villa_rooms_' + propertyId);
    if (!$container.length) {
        return;
    }

    if (response.status !== 'success') {
        $container.data('loaded', false).html('<div class="alert alert-danger small mb-0">' +
            escapeApprovalVillaRoomValue(response.message, 'Unable to load villa rooms.') + '</div>');
        return;
    }

    var rooms = response.results && Array.isArray(response.results.room_details) ?
        response.results.room_details : [];
    $container.data('loaded', true).html(renderApprovalVillaRooms(propertyId, rooms));
}

function renderApprovalVillaRooms(propertyId, rooms) {
    if (!rooms.length) {
        return '<div class="text-muted small py-2">No rooms found for this villa.</div>';
    }

    var cards = $.map(rooms, function (room) {
        var roomId = parseInt(room.room_id, 10);
        if (!isFinite(roomId)) {
            return '';
        }

        var key = propertyId + '_' + roomId;
        var prices = parseApprovalVillaRoomPrices(room.hourly_prices);
        approvalVillaRoomPrices[key] = prices;
        var status = String(room.room_status || 'in_progress');
        var statusClass = status === 'approved' ? 'bg-success' :
            (status === 'rejected' ? 'bg-danger' : 'bg-warning text-dark');
        var statusOptions = ['in_progress', 'approved', 'rejected'].map(function (option) {
            return '<option value="' + option + '"' + (status === option ? ' selected' : '') + '>' +
                option.replace('_', ' ').toUpperCase() + '</option>';
        }).join('');

        return '<div class="border rounded bg-white p-3 mb-3">' +
            '<div class="d-flex justify-content-between align-items-center mb-3">' +
                '<strong>' + escapeApprovalVillaRoomValue(room.room_name || room.room_type, 'Room ' + roomId) +
                ' <span class="text-muted fw-normal">(ID: ' + roomId + ')</span></strong>' +
                '<span class="badge ' + statusClass + ' text-uppercase">' +
                    escapeApprovalVillaRoomValue(status.replace('_', ' ')) + '</span>' +
            '</div>' +
            '<div class="row g-2 align-items-end">' +
                '<div class="col-xl-3 col-md-6"><label class="form-label small mb-1" for="approval_room_type_' + key + '">Room Type</label>' +
                    '<input type="text" class="form-control" id="approval_room_type_' + key + '" required value="' +
                    escapeApprovalVillaRoomValue(room.room_type, 'Standard') + '"></div>' +
                '<div class="col-xl-2 col-md-6"><label class="form-label small mb-1" for="approval_room_capacity_' + key + '">Capacity</label>' +
                    '<input type="number" class="form-control" id="approval_room_capacity_' + key + '" min="0" step="1" required value="' +
                    escapeApprovalVillaRoomValue(room.room_capacity, '0') + '"></div>' +
                '<div class="col-xl-2 col-md-6"><label class="form-label small mb-1" for="approval_room_status_' + key + '">Status</label>' +
                    '<select class="form-select" id="approval_room_status_' + key + '">' + statusOptions + '</select></div>' +
                '<div class="col-xl-2 col-md-6"><label class="form-label small mb-1" for="approval_room_weekday_' + key + '">Weekday Price (₹)</label>' +
                    '<input type="number" class="form-control" id="approval_room_weekday_' + key + '" min="0" step="any" required value="' +
                    escapeApprovalVillaRoomValue(prices.weekday_price, '0') + '"></div>' +
                '<div class="col-xl-3 col-md-6"><label class="form-label small mb-1" for="approval_room_weekend_' + key + '">Weekend Price (₹)</label>' +
                    '<input type="number" class="form-control" id="approval_room_weekend_' + key + '" min="0" step="any" required value="' +
                    escapeApprovalVillaRoomValue(prices.weekend_price, '0') + '"></div>' +
            '</div>' +
            '<div class="d-flex justify-content-end flex-wrap gap-2 mt-3">' +
                '<button type="button" class="btn btn-sm btn-primary approval-room-save-' + key + '" data-action="save-approval-villa-room" data-property-id="' + propertyId + '" data-room-id="' + roomId + '">Save Changes</button>' +
                '<button type="button" class="btn btn-sm btn-outline-danger approval-room-save-' + key + '" data-action="save-approval-villa-room" data-property-id="' + propertyId + '" data-room-id="' + roomId + '" data-status="rejected">Reject</button>' +
                '<button type="button" class="btn btn-sm btn-success approval-room-save-' + key + '" data-action="save-approval-villa-room" data-property-id="' + propertyId + '" data-room-id="' + roomId + '" data-status="approved">Approve</button>' +
            '</div>' +
        '</div>';
    }).join('');

    return '<div class="mt-3"><h6 class="villa-panel-title mb-3">Room Management (' + rooms.length + ')</h6>' + cards + '</div>';
}

function saveApprovalVillaRoom(propertyId, roomId, explicitStatus) {
    var key = propertyId + '_' + roomId;
    var typeInput = document.getElementById('approval_room_type_' + key);
    var capacityInput = document.getElementById('approval_room_capacity_' + key);
    var weekdayInput = document.getElementById('approval_room_weekday_' + key);
    var weekendInput = document.getElementById('approval_room_weekend_' + key);
    var inputs = [typeInput, capacityInput, weekdayInput, weekendInput];
    var invalid = inputs.find(function (input) { return !input.checkValidity(); });
    if (invalid) {
        invalid.reportValidity();
        return;
    }

    var hourlyPrices = $.extend({}, approvalVillaRoomPrices[key], {
        hourly_booking_allowed: 'no',
        price_type: 'hour_price',
        price_3_hrs: 0,
        price_6_hrs: 0,
        price_12_hrs: 0,
        price_24_hrs: 0,
        price_above_24_hrs: 0,
        weekday_price: parseFloat(weekdayInput.value),
        weekend_price: parseFloat(weekendInput.value)
    });
    var userPhone = $.trim(window.localStorage.getItem('tboo_user_phone'));
    var userAuthorization = window.localStorage.getItem('tboo_' + userPhone + '_token');
    var buttonSelector = '.approval-room-save-' + key;

    $(buttonSelector).prop('disabled', true);
    $.ajax({
        headers: {
            Accept: 'application/json',
            Authorization: userAuthorization
        },
        type: 'PUT',
        dataType: 'json',
        crossDomain: true,
        contentType: 'application/json',
        url: APP_URL + '/admin/update-room-details',
        data: JSON.stringify({
            property_id: propertyId,
            room_id: roomId,
            room_type: $.trim(typeInput.value),
            room_capacity: parseInt(capacityInput.value, 10),
            room_status: explicitStatus || $('#approval_room_status_' + key).val(),
            hourly_prices: hourlyPrices
        }),
        success: function (response) {
            if (response.status !== 'success') {
                swal({ title: 'Room Update Failed', text: response.message || 'Unable to update room.', type: 'error' });
                return;
            }

            swal({
                title: 'Room Updated',
                text: response.message || '',
                timer: 1800,
                type: 'success',
                showConfirmButton: false
            });
            loadApprovalVillaRooms(propertyId, true);
        },
        error: function (xhr) {
            var message = xhr.responseJSON && xhr.responseJSON.message ?
                xhr.responseJSON.message : 'Unable to update room. Please try again.';
            swal({ title: 'Room Update Failed', text: message, type: 'error' });
        },
        complete: function () {
            $(buttonSelector).prop('disabled', false);
        }
    });
}

function getPropertyDetailsByIdForApproval(propertyId, divIdKey) {
    var userPhone = $.trim(window.localStorage.getItem("tboo_user_phone"));
    var userAuthorization = window.localStorage.getItem('tboo_' + userPhone + "_token");

    loadApprovalVillaRooms(propertyId, false);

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
                            <div style="display: flex; align-items: center; gap: 12px; padding: 1px 1px;">
                                <span class="villa-panel-title" style="white-space: nowrap; font-weight: 500;">
                                    Owner Prices
                                </span>

                                <div style="display: flex; align-items: center; position: relative; flex: 1; max-width: 240px;">
                                    <input
                                    type="number"
                                    class="form-control"
                                    id="owner_per_${propertyId}"
                                    min="0.01"
                                    max="100"
                                    step="0.01"
                                    placeholder="Enter percentage"
                                    style="padding: 8px 30px 8px 12px; width: 100%; box-sizing: border-box;"
                                    oninput="if(this.value > 100) this.value = 100; if(this.value < 0) this.value = 0;"
                                    />
                                    <span style="position: absolute; right: 12px; color: #6c757d; pointer-events: none;">
                                    %
                                    </span>
                                </div>
                                </div>
                                <div>
                                <div class="col-12 col-md-6">
                                        
                                    </div>
                                    <div class="villa-price-row">
                                        <input type="text" id="owner_fullday_prices_${propertyId}" value="0" class="form-control" maxlength="5" style="width: 25%;" readonly />
                                        <span class="owner-details" style="text-align: left; font-size: 11px;">for Weekday</span>
                                        <input type="text" id="owner_weekend_prices_${propertyId}" value="0" class="form-control" maxlength="5" style="width: 25%;" readonly />
                                        <span class="owner-details" style="text-align: left; font-size: 11px;">for Weekend</span>
                                    </div>
                                    <div class="villa-price-row">
                                        <input type="text" id="owner_morning_prices_${propertyId}" value="0" class="form-control" maxlength="5" style="width: 25%;" readonly />
                                        <span class="owner-details" style="text-align: left; font-size: 11px;">for Morning</span>
                                        <input type="text" id="owner_night_prices_${propertyId}" value="0" class="form-control" maxlength="5" style="width: 25%;" readonly />
                                        <span class="owner-details" style="text-align: left; font-size: 11px;">for Night</span>
                                    </div>
                                    <div class="villa-price-row">
                                        <input type="text" id="owner_weekend_night_prices_${propertyId}" value="0" class="form-control" maxlength="5" style="width: 25%;" readonly />
                                        <span class="owner-details" style="text-align: left; font-size: 11px;">Weekend Night</span>
                                        <input type="text" id="owner_weekend_midday_price_${propertyId}" value="0" class="form-control" maxlength="5" style="width: 25%;" readonly />
                                        <span class="owner-details" style="text-align: left; font-size: 11px;">Weekend Mid Day <br />(3pm to 1pm)</span>
                                    </div>
                                    <div class="villa-price-row">
                                        <input type="text" id="owner_weekday_midday_price_${propertyId}" value="0" class="form-control" maxlength="5" style="width: 25%;" readonly />
                                        <span class="owner-details" style="text-align: left; font-size: 11px;">Weekday Mid Day <br />(3pm to 1pm)</span>
                                        <input type="text" id="owner_weekday_evening_price_${propertyId}" value="0" class="form-control" maxlength="5" style="width: 25%;" readonly />
                                        <span class="owner-details" style="text-align: left; font-size: 11px;">Weekend Evening <br />(6pm to 4pm)</span>
                                    </div>
                                    
                                </div>
                            </div>
                        </div>
                    </div>

                    <div class="row g-3 mb-3">
                        <div class="col-12">
                            <div class="villa-panel">
                                <div class="d-flex flex-wrap justify-content-between align-items-center gap-2">
                                    <h6 class="villa-panel-title mb-0">Villa Rooms</h6>
                                    <button type="button" class="btn btn-sm btn-outline-primary"
                                            data-action="toggle-approval-villa-rooms" data-property-id="${propertyId}">
                                        <i class="mdi mdi-bed-king-outline me-1"></i>Manage Rooms
                                    </button>
                                </div>
                                <div id="approval_villa_rooms_${propertyId}" class="mt-2"></div>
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
                        <span id="owner_percentage_empty_${propertyId}" style="color:red; font-weight:bold; font-size:12px; text-align:center; display:none;">Enter an owner percentage greater than 0 and no more than 100</span>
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
                setupVillaOwnerPriceCalculation(propertyId);
                loadApprovalVillaRooms(propertyId, false);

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

    var owner_per = $('#owner_per_' + property_id).val();
    var owner_percentage = getValidVillaOwnerPercentage(owner_per);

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
    // console.log(owner_per,"kkk");
    

    var customer_prices_given = owner_prices_given = 0;

    if ((weekday_prices == '') || (weekday_prices == 0) || (weekend_prices == '') || (weekend_prices == 0) || (customer_morning_prices == '') || (customer_morning_prices == 0) || (customer_night_prices == '') || (customer_night_prices == 0) || (customer_weekend_night_prices == 0) || (customer_weekend_night_prices == '')) {
        $('#prices_empty_' + property_id).show();
        $('#owner_prices_empty_' + property_id).hide();
        $('#owner_percentage_empty_' + property_id).hide();
        customer_prices_given = 1;
        return false;
    }

    if (owner_percentage === null) {
        $('#owner_percentage_empty_' + property_id).show();
        $('#prices_empty_' + property_id).hide();
        $('#owner_prices_empty_' + property_id).hide();
        return false;
    }

    if ((owner_weekday_prices == '') || (owner_weekday_prices == 0) || (owner_weekend_prices == '') || (owner_weekend_prices == 0) || (owner_morning_prices == '') || (owner_morning_prices == 0) || (owner_night_prices == '') || (owner_night_prices == 0) || (owner_weekend_night_price == 0) || (owner_weekend_night_price == '')) {
        $('#owner_prices_empty_' + property_id).show();
        $('#prices_empty_' + property_id).hide();
        $('#owner_percentage_empty_' + property_id).hide();
        owner_prices_given = 1;
        return false;
    }

    if ((customer_prices_given == 0) && (owner_prices_given == 0)) {
        $('#prices_empty_' + property_id).hide();
        $('#owner_prices_empty_' + property_id).hide();
        $('#owner_percentage_empty_' + property_id).hide();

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
                        window.location.reload()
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
    $(document)
        .on('click', '[data-action="toggle-approval-villa-rooms"]', function (event) {
            event.stopPropagation();
            toggleApprovalVillaRooms($(this).data('property-id'));
        })
        .on('click', '[data-action="save-approval-villa-room"]', function (event) {
            event.stopPropagation();
            saveApprovalVillaRoom(
                $(this).data('property-id'),
                $(this).data('room-id'),
                $(this).data('status')
            );
        });

    var regex = /[.,\s]/g;
    var url = window.location.pathname;
    var filename = url.substring(url.lastIndexOf('/') + 1);
    var final_filename = (filename.split("_").pop());
    var extension = final_filename.split('.').pop();
    filenameWithoutExtension = filename.slice(0, -extension.length).replace(regex, '');

     if (filenameWithoutExtension == 'pending-cottages-approvals') {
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
        url: APP_URL + '/admin/pending-approvals?status=in_progress&program_id=6&approval_user_id=' + approval_user_id,
        data: {},
        success: function (response) {

            if (response.status == "success") {
                if (response.results.length > 0) {
                    var pendingApprovalsHTML = '';
                    $.each(response.results, function (key, value) {
                        var itembrlr = (key == 0) ? 'brlr' : '';
                        //var review_date = splitDateTime(value.review_date_time).slice(0, -3);
                        pendingApprovalsHTML += '<div class="accordion-item mr20" id="full_accordian_' + value.property_id + '" data-property-id="' + value.property_id + '" data-search-name="' + escapeVillaBenefitText(value.property_name || '') + '">\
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
                    searchVillaApprovalsByName();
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

 