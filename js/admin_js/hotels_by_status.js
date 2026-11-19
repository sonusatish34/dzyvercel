var cottageStatusRequest = null;
var cottageStatusRequestNumber = 0;

$(document).ready(function () {
    checkUserValidation();
    createLeftmenu();
    $('#cottages_by_status').attr('style', 'background-color: #070fff;--bs-sidebar-dark-menu-item-active-color: #ffffff;');

    var currentPage = window.location.pathname.split('/').pop();
    $('#side-menu a').each(function () {
        if ($(this).attr('href') === currentPage) {
            $(this).addClass('active').closest('li').addClass('mm-active');
            $(this).parents('ul').addClass('mm-show');
            $(this).parents('li').addClass('mm-active');
            $(this).parents('li').children('a.has-arrow').addClass('mm-active');
        }
    });

    getPropertiesByStatus();
});
console.log("hi");


function cottageStatusAuthorization() {
    var userPhone = $.trim(window.localStorage.getItem('tboo_user_phone'));
    return window.localStorage.getItem('tboo_' + userPhone + '_token');
}

function escapeCottageStatusHtml(value) {
    return $('<div>').text(value === null || value === undefined || value === '' ? 'N/A' : String(value)).html();
}

function parseCottageHikes(hikes, propertyId) {
    if (hikes === null || hikes === undefined || hikes === '') {
        return [];
    }
    try {
        var parsed = typeof hikes === 'string' ? JSON.parse(hikes) : hikes;
        if (Array.isArray(parsed)) {
            return parsed;
        }
        console.error('Property hikes must be an array for property ' + propertyId + '.', hikes);
    } catch (error) {
        console.error('Unable to parse property hikes for property ' + propertyId + '.', error);
    }
    return null;
}

function renderCottageHikes(propertyId, hikes) {
    var html = '<div class="container-fluid" style="margin-top:20px; overflow-x:auto;"><hr>' +
        '<div style="display:flex; justify-content:space-between; align-items:center; gap:10px;">' +
        '<h5 style="margin:0;">Property Hikes</h5>' +
        '<button type="button" class="btn btn-primary btn-sm" onclick="openPropertyHikeModal(' + propertyId + ')">Add Hike</button></div>';

    if (hikes === null) {
        return html + '<p class="text-danger" style="margin-top:10px;">Unable to load hikes. Check the browser console for details.</p></div>';
    }
    if (hikes.length === 0) {
        return html + '<p style="margin-top:10px;">No hikes added.</p></div>';
    }

    html += '<table class="table table-bordered table-sm" style="margin-top:10px; min-width:760px;">' +
        '<thead><tr><th>Title</th><th>Start Date</th><th>End Date</th><th>Hours</th>' +
        '<th>Hike Percentile</th><th>Owner Hike Percentile</th><th>Action</th></tr></thead><tbody>';
    $.each(hikes, function (index, hike) {
        var hikeId = parseInt(hike && hike.hike_id, 10);
        if (!hike || !isFinite(hikeId)) {
            console.error('Skipping a property hike without a valid hike_id for property ' + propertyId + '.', hike);
            return;
        }
        html += '<tr><td>' + escapeCottageStatusHtml(hike.hike_title) + '</td>' +
            '<td>' + escapeCottageStatusHtml(hike.hike_start_date) + '</td>' +
            '<td>' + escapeCottageStatusHtml(hike.hike_end_date) + '</td>' +
            '<td>' + escapeCottageStatusHtml(hike.hike_hours) + '</td>' +
            '<td>' + escapeCottageStatusHtml(hike.hike_percentile) + '</td>' +
            '<td>' + escapeCottageStatusHtml(hike.owner_hike_percentile) + '</td>' +
            '<td><button type="button" class="btn btn-sm btn-outline-danger" onclick="updatePropertyHikeStatus(' + hikeId + ', ' + propertyId + ')">Delete</button></td></tr>';
    });
    return html + '</tbody></table></div>';
}

function renderCottageStatusProperty(property, regionName) {
    var propertyId = parseInt(property.property_id, 10);
    if (!isFinite(propertyId)) {
        console.error('Skipping a cottage with an invalid property_id.', property);
        return '';
    }

    var status = String(property.property_status || '').toLowerCase();
    var ownerAlternate = property.property_alternate_number;
    var watchman = property.property_watch_man_number;
    var manager = property.property_managed_by;
    var hasOwnerPercentage = property.owner_percentage !== null && property.owner_percentage !== undefined;
    var html = '<div class="col-lg-12" id="farmhouse_' + propertyId + '">' +
        '<div class="reject-formhouse-1"><div class="reject-space">' +
        '<h5><strong>' + escapeCottageStatusHtml(property.property_name) + '</strong> (Dozzy - ' + propertyId + ')</h5>' +
        '<p><b>' + escapeCottageStatusHtml(regionName) + '</b></p>' +
        '<p><b>Owner Number: </b>' + escapeCottageStatusHtml(property.owner_phone) + '</p>' +
        '<p><b>Owner Alternate Number: </b>' + escapeCottageStatusHtml(ownerAlternate) + '</p>' +
        '<p><b>Watchman Number: </b>' + escapeCottageStatusHtml(watchman) + '</p>' +
        '<p><b>Manager Number: </b>' + escapeCottageStatusHtml(manager) + '</p>';

    if (status === 'approved' && property.geo_location) {
        html += '<p><b>Cottage Location: </b><br>' + escapeCottageStatusHtml(property.geo_location) + '</p>';
    }
    html += '<p><label for="cottage_owner_percentage_' + propertyId + '"><b>Owner Percentage: </b></label>' +
        '<input type="number" class="form-control d-inline-block" style="width:120px;" id="cottage_owner_percentage_' + propertyId +
        '" min="0"  step="any" required value="' +
        (hasOwnerPercentage ? escapeCottageStatusHtml(property.owner_percentage) : '') + '"> % ' +
        '<button type="button" class="btn btn-sm btn-outline-primary" id="cottage_owner_percentage_button_' + propertyId +
        '" onclick="updateCottageOwnerPercentage(' + propertyId + ')">Update</button> ' +
        '<span id="cottage_owner_percentage_status_' + propertyId + '" aria-live="polite">' +
        (hasOwnerPercentage ? '' : 'Unable to load percentage.') + '</span></p>';
    html += '<div style="margin-top:12px;">' +
        '<button type="button" class="btn btn-sm btn-outline-primary" onclick="toggleCottageRooms(' + propertyId + ')">Manage Rooms</button>' +
        '<div id="cottage_rooms_' + propertyId + '" class="mt-3" style="display:none;"></div></div>';
    html += renderCottageHikes(propertyId, parseCottageHikes(property.property_hikes, propertyId)) +
        '<br><p style="text-align:right;"><b>Property Status: ' + escapeCottageStatusHtml(status) + '</b></p>' +
        '<p style="text-align:right;">';

    if (status === 'approved') {
        html += '<button type="button" class="btn btn-sm btn-outline-warning" onclick="openCottageOfflineModal(' + propertyId + ')">Complete Offline</button> ';
    } else if (status === 'offline') {
        html += '<button type="button" class="btn btn-sm btn-outline-success" onclick="ChangePropertyStatusToOnline(' + propertyId + ')">Move Online</button> ';
    }
    html += '<button type="button" class="btn btn-sm btn-outline-danger" onclick="deleteThisProperty(' + propertyId + ')">Delete Cottage</button>' +
        '</p></div></div></div>';
    return html;
}

function getPropertiesByStatus() {
    var regionName = $('#all_regions').val();
    var propertyStatus = $('#selected_property_status').val();
    var requestNumber = ++cottageStatusRequestNumber;

    if (cottageStatusRequest && cottageStatusRequest.readyState !== 4) {
        cottageStatusRequest.abort();
    }

    $('#cottage_status_loader').show();
    $('#cottage_status_items').hide().empty();
    $('#region_wise_count').text('0');

    cottageStatusRequest = $.ajax({
        headers: {
            Accept: 'application/json',
            Authorization: cottageStatusAuthorization()
        },
        type: 'GET',
        dataType: 'json',
        crossDomain: true,
        contentType: 'application/json',
        url: APP_URL + '/admin/property-by-status?status=' + encodeURIComponent(propertyStatus) +
            '&program_id=4&property_region=' + encodeURIComponent(regionName),
        success: function (response) {
            if (requestNumber !== cottageStatusRequestNumber) {
                return;
            }
            if (!response || response.status !== 'success' || !Array.isArray(response.property_details)) {
                $('#cottage_status_items').html('<p class="text-danger">Unable to load cottages: the server returned an invalid response.</p>');
                return;
            }

            var propertyDetails = response.property_details;
            $('#region_wise_count').text(response.count === undefined ? propertyDetails.length : response.count);
            var html = '';
            $.each(propertyDetails, function (index, property) {
                html += renderCottageStatusProperty(property, regionName);
            });
            $('#cottage_status_items').html(html || '<span style="font-size:15px; color:red; font-weight:bold;">NO DATA FOUND</span>');
            searchCottageProperties();
        },
        error: function (xhr, status) {
            if (status === 'abort' || requestNumber !== cottageStatusRequestNumber) {
                return;
            }
            console.error('Unable to load cottages by status.', xhr);
            $('#cottage_status_items').html('<p class="text-danger">Unable to load cottages. Request failed with status ' +
                escapeCottageStatusHtml(xhr.status || 'unknown') + '.</p>');
        },
        complete: function () {
            if (requestNumber === cottageStatusRequestNumber) {
                $('#cottage_status_loader').hide();
                $('#cottage_status_items').show();
            }
        }
    });
}

function searchCottageProperties() {
    var keyword = $.trim($('#search_value').val()).toLowerCase();
    $('#cottage_status_items > div').each(function () {
        $(this).toggle($(this).text().toLowerCase().indexOf(keyword) !== -1);
    });
}

function toggleCottageRooms(propertyId) {
    var roomsContainer = $('#cottage_rooms_' + propertyId);
    if (roomsContainer.is(':visible')) {
        roomsContainer.hide();
        return;
    }

    roomsContainer.show();
    loadCottageRooms(propertyId, false);
}

function updateCottageOwnerPercentage(propertyId) {
    var percentageInput = document.getElementById('cottage_owner_percentage_' + propertyId);
    if (!percentageInput.checkValidity()) {
        percentageInput.reportValidity();
        return;
    }

    var ownerPercentage = parseFloat(percentageInput.value);
    var updateButton = $('#cottage_owner_percentage_button_' + propertyId);
    var statusMessage = $('#cottage_owner_percentage_status_' + propertyId);
    updateButton.prop('disabled', true);
    statusMessage.text('Saving...');

    $.ajax({
        headers: {
            Accept: 'application/json',
            Authorization: cottageStatusAuthorization()
        },
        type: 'PUT',
        dataType: 'json',
        crossDomain: true,
        contentType: 'application/json',
        url: APP_URL + '/admin/update-owner-percentage',
        data: JSON.stringify({
            property_id: propertyId,
            owner_percentage: ownerPercentage
        }),
        success: function (response) {
            if (!response || response.status !== 'success') {
                var errorMessage = response && response.message ?
                    response.message : 'The server did not update the owner percentage.';
                statusMessage.text(errorMessage);
                swal({ title: 'Unable to update owner percentage', text: errorMessage, type: 'error' });
                return;
            }
            statusMessage.text('Saved.');
            swal({
                title: 'Owner percentage updated',
                text: response.message || 'Owner percentage updated.',
                timer: 2000,
                type: 'success',
                showConfirmButton: false
            });
        },
        error: function (xhr) {
            console.error('Unable to update owner percentage for cottage ' + propertyId + '.', xhr);
            var errorMessage = propertyHikeRequestError(xhr);
            statusMessage.text(errorMessage);
            swal({ title: 'Unable to update owner percentage', text: errorMessage, type: 'error' });
        },
        complete: function () {
            updateButton.prop('disabled', false);
        }
    });
}

function escapeCottageStatusAttribute(value) {
    return $('<div>').text(value === null || value === undefined ? '' : String(value)).html();
}

function cottageRoomHourlyPrices(room) {
    var hourlyPrices = room.hourly_prices;
    if (typeof hourlyPrices === 'string') {
        try {
            hourlyPrices = JSON.parse(hourlyPrices);
        } catch (error) {
            console.error('Unable to parse hourly prices for room ' + room.room_id + '.', error);
            hourlyPrices = {};
        }
    }
    return hourlyPrices && typeof hourlyPrices === 'object' ? hourlyPrices : {};
}

function renderCottageRooms(propertyId, rooms) {
    if (rooms.length === 0) {
        return '<p class="text-muted">No rooms found for this cottage.</p>';
    }

    var html = '<h5>Room &amp; Cottage Management (' + rooms.length + ')</h5>';
    $.each(rooms, function (index, room) {
        var roomId = parseInt(room.room_id, 10);
        if (!isFinite(roomId)) {
            console.error('Skipping a cottage room with an invalid room_id.', room);
            return;
        }
        var hourlyPrices = cottageRoomHourlyPrices(room);
        var hourlyBookingAllowed = hourlyPrices.hourly_booking_allowed || 'no';
        var roomStatus = room.room_status || 'in_progress';
        var badgeClass = roomStatus === 'approved' ? 'badge bg-success' :
            (roomStatus === 'rejected' ? 'badge bg-danger' : 'badge bg-warning text-dark');

        html += '<div class="card mb-3" id="cottage_room_' + roomId + '">' +
            '<div class="card-header d-flex justify-content-between align-items-center">' +
            '<strong>' + escapeCottageStatusHtml(room.room_name || room.room_type || ('Room ' + roomId)) +
            ' (ID: ' + roomId + ')</strong><span class="' + badgeClass + '" id="cottage_room_badge_' + roomId + '">' +
            escapeCottageStatusHtml(roomStatus) + '</span></div><div class="card-body">' +
            '<div class="row"><div class="col-md-4 mb-3"><label class="form-label" for="cottage_room_type_' + roomId + '">Room Type</label>' +
            '<input type="text" class="form-control" id="cottage_room_type_' + roomId + '" value="' +
            escapeCottageStatusAttribute(room.room_type || 'Standard') + '" required></div>' +
            '<div class="col-md-4 mb-3"><label class="form-label" for="cottage_room_capacity_' + roomId + '">Room Capacity</label>' +
            '<input type="number" class="form-control" id="cottage_room_capacity_' + roomId + '" min="0" step="1" value="' +
            escapeCottageStatusHtml(room.room_capacity === undefined || room.room_capacity === null ? 0 : room.room_capacity) + '" required></div>' +
            '<div class="col-md-4 mb-3"><label class="form-label" for="cottage_room_status_' + roomId + '">Room Status</label>' +
            '<select class="form-control" id="cottage_room_status_' + roomId + '">' +
            '<option value="in_progress"' + (roomStatus === 'in_progress' ? ' selected' : '') + '>In Progress</option>' +
            '<option value="approved"' + (roomStatus === 'approved' ? ' selected' : '') + '>Approved</option>' +
            '<option value="rejected"' + (roomStatus === 'rejected' ? ' selected' : '') + '>Rejected</option>' +
            '</select></div></div><h6>Hourly Pricing</h6><div class="row">' +
            cottageRoomNumberField(roomId, 'hourly_booking_allowed', 'Hourly Booking Allowed', hourlyBookingAllowed, 'select') +
            cottageRoomNumberField(roomId, 'price_type', 'Price Type', hourlyPrices.price_type || 'hour_price', 'text') +
            cottageRoomNumberField(roomId, 'weekday_price', 'Weekday Price', hourlyPrices.weekday_price, 'number') +
            cottageRoomNumberField(roomId, 'weekend_price', 'Weekend Price', hourlyPrices.weekend_price, 'number') +
            '</div><div class="row" id="cottage_hourly_prices_' + roomId + '" style="display:' +
            (hourlyBookingAllowed === 'yes' ? 'flex' : 'none') + ';">';

        var priceFields = [
            ['price_3_hrs', 'Price (3 hours)'],
            ['price_6_hrs', 'Price (6 hours)'],
            ['price_12_hrs', 'Price (12 hours)'],
            ['price_24_hrs', 'Price (24 hours)'],
            ['price_above_24_hrs', 'Price (above 24 hours)']
        ];
        $.each(priceFields, function (fieldIndex, field) {
            html += cottageRoomNumberField(roomId, field[0], field[1], hourlyPrices[field[0]], 'number', hourlyBookingAllowed !== 'yes');
        });

        html += '</div><div class="d-flex justify-content-end gap-2">' +
            '<button type="button" class="btn btn-primary cottage-room-action-' + roomId + '" id="cottage_room_save_' + roomId +
            '" onclick="submitCottageRoomUpdate(' + propertyId + ', ' + roomId + ')">Update Room Details</button>' +
            '<button type="button" class="btn btn-danger cottage-room-action-' + roomId + '" onclick="submitCottageRoomUpdate(' + propertyId + ', ' + roomId + ', \'rejected\')">Reject</button>' +
            '<button type="button" class="btn btn-success cottage-room-action-' + roomId + '" onclick="submitCottageRoomUpdate(' + propertyId + ', ' + roomId + ', \'approved\')">Approve</button>' +
            '</div></div></div>';
    });
    return html;
}

function cottageRoomNumberField(roomId, fieldName, label, value, inputType, disabled) {
    var fieldId = 'cottage_room_' + fieldName + '_' + roomId;
    var fieldValue = value === undefined || value === null || value === '' ? (inputType === 'number' ? 0 : '') : value;
    var html = '<div class="col-md-3 col-sm-6 mb-3"><label class="form-label" for="' + fieldId + '">' +
        escapeCottageStatusHtml(label) + '</label>';
    if (inputType === 'select') {
        html += '<select class="form-control" id="' + fieldId + '" onchange="toggleCottageHourlyPrices(' + roomId + ')">' +
            '<option value="no"' + (fieldValue === 'no' ? ' selected' : '') + '>No</option>' +
            '<option value="yes"' + (fieldValue === 'yes' ? ' selected' : '') + '>Yes</option></select>';
    } else {
        html += '<input type="' + inputType + '" class="form-control" id="' + fieldId + '" value="' +
            escapeCottageStatusAttribute(fieldValue) + '"' + (inputType === 'number' ? ' min="0" step="any"' : '') +
            (disabled ? ' disabled' : '') + ' required>';
    }
    return html + '</div>';
}

function toggleCottageHourlyPrices(roomId) {
    var hourlyPricesEnabled = $('#cottage_room_hourly_booking_allowed_' + roomId).val() === 'yes';
    var hourlyPricesContainer = $('#cottage_hourly_prices_' + roomId);
    hourlyPricesContainer.toggle(hourlyPricesEnabled);
    hourlyPricesContainer.find('input').prop('disabled', !hourlyPricesEnabled);

    if (!hourlyPricesEnabled) {
        hourlyPricesContainer.find('input').val('0');
    }
}

function submitCottageRoomUpdate(propertyId, roomId, explicitStatus) {
    var capacity = document.getElementById('cottage_room_capacity_' + roomId);
    var hourlyBookingAllowed = $('#cottage_room_hourly_booking_allowed_' + roomId).val();
    var hourlyPricingEnabled = hourlyBookingAllowed === 'yes';
    var priceFields = hourlyPricingEnabled ? [
        'price_3_hrs',
        'price_6_hrs',
        'price_12_hrs',
        'price_24_hrs',
        'price_above_24_hrs'
    ] : [];
    var hourlyPrices = {
        hourly_booking_allowed: hourlyBookingAllowed,
        weekday_price: 0,
        weekend_price: 0,
        price_type: $.trim($('#cottage_room_price_type_' + roomId).val()),
        price_3_hrs: 0,
        price_6_hrs: 0,
        price_12_hrs: 0,
        price_24_hrs: 0,
        price_above_24_hrs: 0
    };

    if (!capacity.checkValidity() ||
        !document.getElementById('cottage_room_type_' + roomId).checkValidity() ||
        !document.getElementById('cottage_room_price_type_' + roomId).checkValidity()) {
        capacity.reportValidity();
        return;
    }

    var weekdayPrice = document.getElementById('cottage_room_weekday_price_' + roomId);
    var weekendPrice = document.getElementById('cottage_room_weekend_price_' + roomId);
    if (!weekdayPrice.checkValidity()) {
        weekdayPrice.reportValidity();
        return;
    }
    if (!weekendPrice.checkValidity()) {
        weekendPrice.reportValidity();
        return;
    }
    hourlyPrices.weekday_price = parseFloat(weekdayPrice.value);
    hourlyPrices.weekend_price = parseFloat(weekendPrice.value);

    for (var index = 0; index < priceFields.length; index++) {
        var fieldName = priceFields[index];
        var input = document.getElementById('cottage_room_' + fieldName + '_' + roomId);
        if (!input.checkValidity()) {
            input.reportValidity();
            return;
        }
        hourlyPrices[fieldName] = parseFloat(input.value);
    }

    var payload = {
        property_id: propertyId,
        room_id: roomId,
        room_type: $.trim($('#cottage_room_type_' + roomId).val()),
        room_capacity: parseInt(capacity.value, 10),
        room_status: explicitStatus || $('#cottage_room_status_' + roomId).val(),
        hourly_prices: hourlyPrices
    };

    var roomActionButtons = $('.cottage-room-action-' + roomId);
    roomActionButtons.prop('disabled', true);
    if (!hourlyPricingEnabled) {
        $.ajax({
            headers: {
                Accept: 'application/json',
                Authorization: cottageStatusAuthorization()
            },
            type: 'PUT',
            dataType: 'json',
            crossDomain: true,
            contentType: 'application/json',
            url: APP_URL + '/admin/remove-hourly-prices',
            data: JSON.stringify({ property_id: propertyId, room_id: roomId }),
            success: function (response) {
                if (!response || response.status !== 'success') {
                    roomActionButtons.prop('disabled', false);
                    swal({ title: 'Unable to remove hourly prices', text: response && response.message ? response.message : 'The server did not remove the hourly prices.', type: 'error' });
                    return;
                }
                saveCottageRoomDetails(propertyId, roomId, payload, roomActionButtons, true);
            },
            error: function (xhr) {
                roomActionButtons.prop('disabled', false);
                console.error('Unable to remove hourly prices for room ' + roomId + '.', xhr);
                swal({ title: 'Unable to remove hourly prices', text: propertyHikeRequestError(xhr), type: 'error' });
            }
        });
        return;
    }
    saveCottageRoomDetails(propertyId, roomId, payload, roomActionButtons, false);
}

function saveCottageRoomDetails(propertyId, roomId, payload, roomActionButtons, hourlyPricesRemoved) {
    $.ajax({
        headers: {
            Accept: 'application/json',
            Authorization: cottageStatusAuthorization()
        },
        type: 'PUT',
        dataType: 'json',
        crossDomain: true,
        contentType: 'application/json',
        url: APP_URL + '/admin/update-room-details',
        data: JSON.stringify(payload),
        success: function (response) {
            if (!response || response.status !== 'success') {
                var errorMessage = response && response.message ? response.message : 'The server did not update the room.';
                if (hourlyPricesRemoved) {
                    errorMessage = 'Hourly prices were removed, but room details were not updated. ' + errorMessage;
                }
                swal({ title: 'Unable to update room', text: errorMessage, type: 'error' });
                return;
            }
            var successMessage = response.message || 'Room details updated.';
            if (hourlyPricesRemoved) {
                successMessage += ' Hourly prices removed.';
            }
            swal({ title: 'Room details updated', text: successMessage, timer: 2000, type: 'success', showConfirmButton: false });
            loadCottageRooms(propertyId, true);
        },
        error: function (xhr) {
            console.error('Unable to update cottage room ' + roomId + '.', xhr);
            swal({ title: 'Unable to update room', text: propertyHikeRequestError(xhr), type: 'error' });
        },
        complete: function () {
            roomActionButtons.prop('disabled', false);
        }
    });
}

function loadCottageRooms(propertyId, forceReload) {
    var roomsContainer = $('#cottage_rooms_' + propertyId);
    roomsContainer.show();
    if (!forceReload && (roomsContainer.attr('data-loaded') === 'true' || roomsContainer.attr('data-loading') === 'true')) {
        return;
    }
    roomsContainer.removeAttr('data-loaded').attr('data-loading', 'true').html('<p class="text-muted">Loading room details...</p>');
    $.ajax({
        headers: {
            Accept: 'application/json',
            Authorization: cottageStatusAuthorization()
        },
        type: 'GET',
        dataType: 'json',
        crossDomain: true,
        contentType: 'application/json',
        url: APP_URL + '/admin/room-details?property_id=' + encodeURIComponent(propertyId),
        success: function (response) {
            if (!response || !response.results || !Array.isArray(response.results.room_details)) {
                roomsContainer.html('<p class="text-danger">Unable to load rooms: the server returned an invalid response.</p>');
                return;
            }
            roomsContainer.attr('data-loaded', 'true').html(renderCottageRooms(propertyId, response.results.room_details));
        },
        error: function (xhr) {
            console.error('Unable to load cottage rooms for property ' + propertyId + '.', xhr);
            roomsContainer.html('<p class="text-danger">Unable to load room details. ' +
                escapeCottageStatusHtml(propertyHikeRequestError(xhr)) + '</p>');
        },
        complete: function () {
            roomsContainer.removeAttr('data-loading');
        }
    });
}

function openPropertyHikeModal(propertyId) {
    var form = document.getElementById('propertyHikeForm');
    form.reset();
    $('#hike_property_id').val(propertyId);
    window.bootstrap.Modal.getOrCreateInstance(document.getElementById('propertyHikeModal')).show();
}

function propertyHikeRequestError(xhr) {
    return xhr.responseJSON && xhr.responseJSON.message ?
        xhr.responseJSON.message : 'Request failed with status ' + (xhr.status || 'unknown') + '.';
}

function addPropertyHike() {
    var form = document.getElementById('propertyHikeForm');
    if (!form.checkValidity()) {
        form.reportValidity();
        return;
    }

    var startDate = $('#hike_start_date').val();
    var endDate = $('#hike_end_date').val();
    if (endDate < startDate || !$.trim($('#hike_title').val())) {
        swal({ title: 'Invalid hike details', text: 'Enter a title and an end date on or after the start date.', type: 'error' });
        return;
    }

    var hikeData = {
        property_id: parseInt($('#hike_property_id').val(), 10),
        hike_title: $.trim($('#hike_title').val()),
        hike_start_date: startDate + ' 00:00:00',
        hike_end_date: endDate + ' 00:00:00',
        hike_hours: parseInt($('#hike_hours').val(), 10),
        hike_percentile: parseInt($('#hike_percentile').val(), 10),
        owner_hike_percentile: parseInt($('#owner_hike_percentile').val(), 10)
    };

    $('#savePropertyHikeButton').prop('disabled', true);
    $.ajax({
        headers: { Accept: 'application/json', Authorization: cottageStatusAuthorization() },
        type: 'PUT',
        dataType: 'json',
        crossDomain: true,
        contentType: 'application/json',
        url: APP_URL + '/admin/add-hike',
        data: JSON.stringify(hikeData),
        success: function (response) {
            if (response.status !== 'success') {
                swal({ title: 'Unable to add hike', text: response.message || 'The server did not add the hike.', type: 'error' });
                return;
            }
            window.bootstrap.Modal.getOrCreateInstance(document.getElementById('propertyHikeModal')).hide();
            form.reset();
            swal({ title: 'Hike added successfully', text: response.message || '', timer: 2000, type: 'success', showConfirmButton: false });
            getPropertiesByStatus();
        },
        error: function (xhr) {
            swal({ title: 'Unable to add hike', text: propertyHikeRequestError(xhr), type: 'error' });
        },
        complete: function () {
            $('#savePropertyHikeButton').prop('disabled', false);
        }
    });
}

function updatePropertyHikeStatus(hikeId, propertyId) {
    swal({
        title: 'Delete property hike?',
        text: 'This will delete property hike with id: ' + hikeId,
        type: 'warning',
        showCancelButton: true,
        confirmButtonText: 'Delete Hike',
        cancelButtonText: 'Cancel'
    }).then(function (result) {
        if (!result.value) {
            return;
        }
        $.ajax({
            headers: { Accept: 'application/json', Authorization: cottageStatusAuthorization() },
            type: 'PUT',
            dataType: 'json',
            crossDomain: true,
            contentType: 'application/json',
            url: APP_URL + '/admin/update-hike-status',
            data: JSON.stringify({ hike_id: hikeId, property_id: propertyId }),
            success: function (response) {
                if (response.status !== 'success') {
                    swal({ title: 'Unable to delete hike', text: response.message || 'The server did not update the hike status.', type: 'error' });
                    return;
                }
                swal({ title: 'Hike deleted', text: response.message || '', timer: 2000, type: 'success', showConfirmButton: false });
                getPropertiesByStatus();
            },
            error: function (xhr) {
                swal({ title: 'Unable to delete hike', text: propertyHikeRequestError(xhr), type: 'error' });
            }
        });
    });
}

function deleteThisProperty(propertyId) {
    swal({
        title: 'Are you sure?',
        text: 'Do you want to delete this cottage?',
        type: 'warning',
        showCancelButton: true,
        confirmButtonText: 'Yes, delete it',
        cancelButtonText: 'Cancel'
    }).then(function (result) {
        if (!result.value) {
            return;
        }
        $.ajax({
            headers: { Accept: 'application/json', Authorization: cottageStatusAuthorization() },
            type: 'DELETE',
            dataType: 'json',
            crossDomain: true,
            contentType: 'application/json',
            url: APP_URL + '/admin/delete-property?property_id=' + encodeURIComponent(propertyId),
            success: function () {
                $('#farmhouse_' + propertyId).remove();
                swal({ title: 'Cottage deleted successfully', timer: 2000, type: 'success', showConfirmButton: false });
            },
            error: function (xhr) {
                swal({ title: 'Unable to delete cottage', text: propertyHikeRequestError(xhr), type: 'error' });
            }
        });
    });
}

function openCottageOfflineModal(propertyId) {
    document.getElementById('propertyOfflineForm').reset();
    $('#offline_property_id').val(propertyId);
    window.bootstrap.Modal.getOrCreateInstance(document.getElementById('propertyOfflineModal')).show();
}

function changeCottageStatusToOffline() {
    var propertyId = parseInt($('#offline_property_id').val(), 10);
    var payload = {
        property_id: propertyId,
        offline_title: $.trim($('#property_reason_title').val()),
        offline_reason: $.trim($('#property_status_reason').val())
    };
    $('#saveOfflineStatusButton').prop('disabled', true);
    $.ajax({
        headers: { Accept: 'application/json', Authorization: cottageStatusAuthorization() },
        type: 'PUT',
        dataType: 'json',
        crossDomain: true,
        contentType: 'application/json',
        url: APP_URL + '/admin/make-offline',
        data: JSON.stringify(payload),
        success: function (response) {
            if (response.status !== 'success') {
                swal({ title: 'Unable to move cottage offline', text: response.message || 'The server did not update the cottage status.', type: 'error' });
                return;
            }
            window.bootstrap.Modal.getOrCreateInstance(document.getElementById('propertyOfflineModal')).hide();
            getPropertiesByStatus();
        },
        error: function (xhr) {
            swal({ title: 'Unable to move cottage offline', text: propertyHikeRequestError(xhr), type: 'error' });
        },
        complete: function () {
            $('#saveOfflineStatusButton').prop('disabled', false);
        }
    });
}

function ChangePropertyStatusToOnline(propertyId) {
    $.ajax({
        headers: { Accept: 'application/json', Authorization: cottageStatusAuthorization() },
        type: 'PUT',
        dataType: 'json',
        crossDomain: true,
        contentType: 'application/json',
        url: APP_URL + '/admin/make-online?property_id=' + encodeURIComponent(propertyId),
        success: function (response) {
            if (response.status !== 'success') {
                swal({ title: 'Unable to move cottage online', text: response.message || 'The server did not update the cottage status.', type: 'error' });
                return;
            }
            getPropertiesByStatus();
        },
        error: function (xhr) {
            swal({ title: 'Unable to move cottage online', text: propertyHikeRequestError(xhr), type: 'error' });
        }
    });
}
