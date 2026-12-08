let activeRequest = null;
let requestCounter = 0;
const roomPricesCache = {};

const STATUS_STYLES = {
    approved: 'bg-success text-white',
    rejected: 'bg-danger text-white',
    offline: 'bg-secondary text-white',
    deleted: 'bg-dark text-white',
    in_review: 'bg-info text-white',
    in_progress: 'bg-warning text-dark'
};

const esc = (val, fallback = 'N/A') =>
    $('<div>').text(val === null || val === undefined || val === '' ? fallback : String(val)).html();
const escAttr = (val) => esc(val, '').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
const asArray = (value) => {
    const parsed = parseJsonSafe(value, []);
    if (Array.isArray(parsed)) return parsed;
    return parsed && typeof parsed === 'object' ? Object.values(parsed) : [];
};
const getComplimentaryBenefitGroups = (value) => {
    const parsed = parseJsonSafe(value, {});
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
        return { restrictions: [], benefits: [] };
    }

    const getEnabledEntries = (group) => {
        const entries = parseJsonSafe(group, {});
        if (!entries || typeof entries !== 'object' || Array.isArray(entries)) return [];

        return Object.entries(entries).filter(([, enabled]) => {
            if (typeof enabled === 'boolean') return enabled;
            if (typeof enabled === 'number') return enabled > 0;
            return enabled !== null && enabled !== undefined &&
                !['', 'no', 'false', '0'].includes(String(enabled).trim().toLowerCase());
        });
    };

    return {
        restrictions: getEnabledEntries(parsed.restrictions),
        benefits: getEnabledEntries(parsed.complimentary_benefits)
    };
};

const getAuthToken = () => {
    const phone = $.trim(localStorage.getItem('tboo_user_phone'));
    return localStorage.getItem(`tboo_${phone}_token`);
};

const parseJsonSafe = (data, fallback) => {
    if (!data) return fallback;
    if (typeof data === 'object') return data;
    try { return JSON.parse(data); } catch { return fallback; }
};

function apiRequest({ method = 'GET', path, data, btn, onSuccess, onError, onComplete }) {
    if (btn) $(btn).prop('disabled', true);
    return $.ajax({
        headers: { Accept: 'application/json', Authorization: getAuthToken() },
        type: method,
        dataType: 'json',
        contentType: 'application/json',
        url: APP_URL + path,
        data: data ? JSON.stringify(data) : undefined,
        success: (res) => {
            if (res && (res.status === 'success' || res.results)) {
                onSuccess?.(res);
            } else {
                const msg = res?.message || 'Unexpected server response.';
                onError ? onError(msg) : swal({ title: 'Action Failed', text: msg, type: 'error' });
            }
        },
        error: (xhr, status) => {
            if (status === 'abort') return;
            const msg = xhr.responseJSON?.message || `Request failed (Status: ${xhr.status || 'unknown'}).`;
            onError ? onError(msg) : swal({ title: 'Request Error', text: msg, type: 'error' });
        },
        complete: () => {
            if (btn) $(btn).prop('disabled', false);
            onComplete?.();
        }
    });
}

// --- Initialization & Event Delegation ---
$(document).ready(function () {
    checkUserValidation();
    createLeftmenu();
    $('#cottages_by_status').attr('style', 'background-color: #070fff; --bs-sidebar-dark-menu-item-active-color: #ffffff;');

    const currentPage = location.pathname.split('/').pop();
    $(`#side-menu a[href="${currentPage}"]`).addClass('active')
        .parents('ul').addClass('mm-show').end()
        .parents('li').addClass('mm-active')
        .children('a.has-arrow').addClass('mm-active');

    $('#all_regions, #selected_property_status').on('change', getPropertiesByStatus);
    $('#search_value').on('input', filterDisplayedProperties);
    $('#propertyHikeForm').on('submit', (e) => { e.preventDefault(); addPropertyHike(); });
    $('#propertyOfflineForm').on('submit', (e) => { e.preventDefault(); submitOfflineStatus(); });

    $('#cottage_status_items')
        .on('click', '[data-action="update-pct"]', function () { updateOwnerPercentage($(this).data('id')); })
        .on('click', '[data-action="toggle-rooms"]', function () { toggleRooms($(this).data('id')); })
        .on('click', '[data-action="open-hike"]', function () { openModal('propertyHikeModal', 'propertyHikeForm', 'hike_property_id', $(this).data('id')); })
        .on('click', '[data-action="delete-hike"]', function () { deleteHike($(this).data('hike-id'), $(this).data('id')); })
        .on('click', '[data-action="open-offline"]', function () { openModal('propertyOfflineModal', 'propertyOfflineForm', 'offline_property_id', $(this).data('id')); })
        .on('click', '[data-action="move-online"]', function () { movePropertyOnline($(this).data('id')); })
        .on('click', '[data-action="delete-property"]', function () { deleteProperty($(this).data('id')); })
        .on('click', '[data-action="approve-property"]', function () { confirmPropertyApproval($(this).data('id'), this); })
        .on('click', '[data-action="reject-property"]', function () { promptPropertyRejection($(this).data('id'), this); })
        .on('click', '[data-action="save-room"]', function () {
            saveRoom($(this).data('id'), $(this).data('room-id'), $(this).data('status'));
        });

    getPropertiesByStatus();
});

function openModal(modalId, formId, hiddenInputId, propertyId) {
    document.getElementById(formId).reset();
    $(`#${hiddenInputId}`).val(propertyId);
    bootstrap.Modal.getOrCreateInstance(document.getElementById(modalId)).show();
}

// --- Load & Filter Properties ---
function getPropertiesByStatus() {
    const region = $('#all_regions').val();
    const status = $('#selected_property_status').val();
    const reqId = ++requestCounter;

    if (activeRequest && activeRequest.readyState !== 4) activeRequest.abort();

    $('#cottage_status_loader').show();
    $('#cottage_status_items').hide().empty();
    $('#region_wise_count').text('0');

    activeRequest = apiRequest({
        path: `/admin/property-by-status?status=${encodeURIComponent(status)}&program_id=2&property_region=${encodeURIComponent(region)}`,
        onSuccess: (res) => {
            if (reqId !== requestCounter) return;
            const list = Array.isArray(res.property_details) ? res.property_details : [];
            $('#region_wise_count').text(res.count ?? list.length);
            const html = list.map((p) => renderPropertyCard(p, region)).join('');
            $('#cottage_status_items').html(html || '<div class="alert alert-light border text-center py-4 fw-semibold text-muted">No resorts found for the selected filters.</div>');
            filterDisplayedProperties();
            const firstProperty = list.find((property) => Number.isFinite(parseInt(property.property_id, 10)));
            const firstPropertyId = parseInt(firstProperty?.property_id, 10);
            if (isFinite(firstPropertyId)) {
                $(`#cottage_rooms_${firstPropertyId}`).show();
                loadRooms(firstPropertyId, false);
            }
        },
        onError: (msg) => {
            if (reqId === requestCounter) $('#cottage_status_items').html(`<div class="alert alert-danger">${esc(msg)}</div>`);
        },
        onComplete: () => {
            if (reqId === requestCounter) {
                $('#cottage_status_loader').hide();
                $('#cottage_status_items').show();
            }
        }
    });
}

function filterDisplayedProperties() {
    const q = $.trim($('#search_value').val()).toLowerCase();
    $('#cottage_status_items .resort-card').each(function () {
        $(this).toggle(($(this).data('search') || '').includes(q));
    });
}

// --- Rendering ---
function renderPropertyCard(p, region) {
    const id = parseInt(p.property_id, 10);
    if (!isFinite(id)) return '';

    const details = p.property_data || p;
    const status = String(p.property_status || '').toLowerCase();
    const statusClass = STATUS_STYLES[status] || 'bg-secondary text-white';
    const hasPct = p.owner_percentage !== null && p.owner_percentage !== undefined;
    const hikes = parseJsonSafe(p.property_hikes, []);
    const searchIndex = `${p.property_name || ''} dozzy ${id} ${p.owner_phone || ''} ${p.property_managed_by || ''}`.toLowerCase();
    const propertyImages = asArray(p.property_images || details.property_images);
    const amenities = asArray(p.amenities || details.amenities);
    const games = asArray(p.games || details.games);
    const complimentaryBenefitGroups = getComplimentaryBenefitGroups(
        p.complimentary_benefits || details.complimentary_benefits
    );
    const imageCarousel = propertyImages.length
        ? `<div id="property_images_${id}" class="carousel slide property-carousel">
            <div class="carousel-inner">
                ${propertyImages.map((image, index) => `
                    <div class="carousel-item ${index === 0 ? 'active' : ''}">
                        <img src="${escAttr(image.attribute_value || image.url || image.image_url)}" alt="${escAttr(image.attribute_name || `Resort image ${index + 1}`)}">
                    </div>
                `).join('')}
            </div>
            ${propertyImages.length > 1 ? `
                <button class="carousel-control-prev" type="button" data-bs-target="#property_images_${id}" data-bs-slide="prev" aria-label="Previous image">
                    <span class="carousel-control-prev-icon" aria-hidden="true"></span>
                </button>
                <button class="carousel-control-next" type="button" data-bs-target="#property_images_${id}" data-bs-slide="next" aria-label="Next image">
                    <span class="carousel-control-next-icon" aria-hidden="true"></span>
                </button>` : ''}
        </div>`
        : '<div class="property-image-empty">No resort images</div>';
    const renderList = (items) => items.length
        ? items.slice(0, 8).map((item) => `<li>${esc(item.attribute_name || item.amenity_name || item.name || item.title || item.attribute_value || item)}</li>`).join('')
        : '<li class="text-muted">No details available</li>';
    const propertyName = p.property_name || details.property_name;
    const ownerNumber = details.owner_number || p.owner_phone;
    const alternateNumber = details.property_alternate_number || p.property_alternate_number;
    const watchmanNumber = details.property_watch_man_number || p.property_watch_man_number;
    const location = details.geo_location || p.geo_location;
    const squareYards = details.property_square_yards || p.property_square_yards;

    return `
    <div class="resort-card mb-4" id="farmhouse_${id}" data-search="${escAttr(searchIndex)}">
        <div class="resort-card-header d-flex flex-wrap justify-content-between align-items-center gap-2">
            <div class="d-flex flex-wrap align-items-center gap-2">
                <h5 class="mb-0 fw-bold text-dark">${esc(propertyName)}</h5>
                <span class="badge bg-light text-dark border">Dozzy ${id}</span>
                <span class="badge bg-primary bg-opacity-10 text-primary"><i class="mdi mdi-map-marker me-1"></i>${esc(region)}</span>
            </div>
            <span class="status-pill ${statusClass} text-uppercase">${esc(status.replace('_', ' '))}</span>
        </div>

        <div class="card-body">
            <div class="resort-overview row g-2">
                <div class="col-xl-3 col-sm-6">
                    <div class="resort-panel">
                        <div class="resort-panel-title">Swimming Pool / Resort Images</div>
                        ${imageCarousel}
                    </div>
                </div>
                <div class="col-xl-3 col-sm-6">
                    <div class="resort-panel">
                        <div class="resort-panel-title d-flex justify-content-between">Amenities <span class="text-muted">Games</span></div>
                        <div class="row g-1">
                            <div class="col-7"><ul class="resort-amenity-list">${renderList(amenities)}</ul></div>
                            <div class="col-5"><ul class="resort-amenity-list">${renderList(games)}</ul></div>
                        </div>
                    </div>
                </div>
                <div class="col-xl-3 col-sm-6">
                    <div class="resort-panel">
                        <div class="resort-panel-title">Farmhouse Location</div>
                        <p class="resort-contact-line">${esc(location)}</p>
                        <p class="resort-contact-line mb-0">Area: ${esc(squareYards)} sq. yards</p>
                    </div>
                </div>
                <div class="col-xl-3 col-sm-6">
                    <div class="resort-panel">
                        <div class="resort-panel-title">Owner Profile</div>
                        <p class="resort-contact-line">Partner Number: ${esc(ownerNumber)}</p>
                        <p class="resort-contact-line">Alternative Number: ${esc(alternateNumber)}</p>
                        <p class="resort-contact-line mb-0">Watchman Number: ${esc(watchmanNumber)}</p>
                    </div>
                </div>
            </div>

            <div class="resort-tags">
                <span class="resort-tag ${status === 'rejected' || status === 'in_review' ? 'is-muted' : ''}">${esc(status.replace('_', ' ') || 'Status pending')}</span>
                ${details.property_food_allowed ? `<span class="resort-tag">Food ${esc(details.property_food_allowed)}</span>` : ''}
                ${details.early_check_in ? `<span class="resort-tag">Early Check-In ${esc(details.early_check_in)}</span>` : ''}
                ${details.free_food_available ? `<span class="resort-tag">Free Food ${esc(details.free_food_available)}</span>` : ''}
                ${details.complementary_food ? `<span class="resort-tag">Complementary Food ${esc(details.complementary_food)}</span>` : ''}
                ${complimentaryBenefitGroups.restrictions.map(([label]) => `<span class="resort-tag is-muted">${esc(label)}</span>`).join('')}
                ${complimentaryBenefitGroups.benefits.length
                    ? complimentaryBenefitGroups.benefits.map(([label]) => `<span class="resort-tag">${esc(label)}</span>`).join('')
                    : '<span class="resort-tag is-empty">No complimentary benefits</span>'}
            </div>

            <div class="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-3">
                <h6 class="resort-section-title">Rooms &amp; Prices</h6>
                <button type="button" class="btn btn-sm btn-outline-primary px-3" data-action="toggle-rooms" data-id="${id}">
                    <i class="mdi mdi-bed-king-outline me-1"></i>Rooms &amp; Prices
                </button>
            </div>
            <div id="cottage_rooms_${id}" class="mb-3" style="display:none;"></div>

            <div class="section-box mb-3">
                <div class="d-flex flex-wrap align-items-center gap-2">
                    <label for="pct_${id}" class="fw-semibold text-dark mb-0">Owner Share</label>
                    <div class="input-group input-group-sm" style="width: 135px;">
                        <input type="number" class="form-control fw-semibold" id="pct_${id}" min="0" step="any" required value="${hasPct ? escAttr(p.owner_percentage) : ''}">
                        <span class="input-group-text bg-white">%</span>
                    </div>
                    <button type="button" class="btn btn-sm btn-primary px-3" id="pct_btn_${id}" data-action="update-pct" data-id="${id}">Update</button>
                    <small id="pct_status_${id}" class="text-muted">${hasPct ? '' : 'Not set'}</small>
                </div>
            </div>

            ${renderHikesSection(id, hikes)}
        </div>

        <div class="card-footer px-4 py-3 d-flex flex-wrap justify-content-end gap-2">
            ${status !== 'approved' ? `<button type="button" class="btn btn-sm btn-success px-3" data-action="approve-property" data-id="${id}"><i class="mdi mdi-check-circle-outline me-1"></i>Approve Property</button>` : ''}
            ${status !== 'rejected' ? `<button type="button" class="btn btn-sm btn-outline-danger px-3" data-action="reject-property" data-id="${id}"><i class="mdi mdi-close-circle-outline me-1"></i>Reject Property</button>` : ''}
            ${status === 'approved' ? `<button type="button" class="btn btn-sm btn-outline-warning px-3" data-action="open-offline" data-id="${id}"><i class="mdi mdi-cloud-off-outline me-1"></i>Complete Offline</button>` : ''}
            ${status === 'offline' ? `<button type="button" class="btn btn-sm btn-outline-success px-3" data-action="move-online" data-id="${id}"><i class="mdi mdi-cloud-check-outline me-1"></i>Move Online</button>` : ''}
            <button type="button" class="btn btn-sm btn-outline-danger px-3" data-action="delete-property" data-id="${id}"><i class="mdi mdi-trash-can-outline me-1"></i>Delete Resort</button>
        </div>
    </div>`;
}

function renderHikesSection(propertyId, hikes) {
    const header = `
        <div class="d-flex justify-content-between align-items-center mb-2">
            <h6 class="mb-0 fw-bold text-dark"><i class="mdi mdi-chart-line-variant text-primary me-1"></i>Property Hikes</h6>
            <button type="button" class="btn btn-sm btn-dark px-3" data-action="open-hike" data-id="${propertyId}">
                <i class="mdi mdi-plus me-1"></i>Add Hike
            </button>
        </div>`;

    if (!Array.isArray(hikes) || !hikes.length) {
        return `<div class="section-box">${header}<p class="text-muted small mb-0">No active or scheduled price hikes.</p></div>`;
    }

    const rows = hikes.map((h) => {
        const hikeId = parseInt(h?.hike_id, 10);
        if (!isFinite(hikeId)) return '';
        return `<tr>
            <td class="fw-semibold">${esc(h.hike_title)}</td>
            <td>${esc(h.hike_start_date).slice(0,10)}</td>
            <td>${esc(h.hike_end_date).slice(0,10)}</td>
            <td>${esc(h.hike_hours)} hrs</td>
            <td><span class="badge bg-info text-dark">${esc(h.hike_percentile)}%</span></td>
            <td><span class="badge bg-secondary">${esc(h.owner_hike_percentile)}%</span></td>
            <td class="text-end">
                <button type="button" class="btn btn-sm btn-outline-danger" data-action="delete-hike" data-id="${propertyId}" data-hike-id="${hikeId}">
                    <i class="mdi mdi-delete-outline"></i> Delete
                </button>
            </td>
        </tr>`;
    }).join('');

    return `
        <div class="section-box">
            ${header}
            <div class="table-responsive mt-2">
                <table class="table table-hover table-bordered bg-white table-sm align-middle mb-0">
                    <thead class="table-light">
                        <tr><th>Title</th><th>Start Date</th><th>End Date</th><th>Max Hours</th><th>Customer Hike</th><th>Owner Hike</th><th class="text-end">Action</th></tr>
                    </thead>
                    <tbody>${rows}</tbody>
                </table>
            </div>
        </div>`;
}

// --- Property & Hike Actions ---
function confirmPropertyApproval(id, button) {
    swal({
        title: 'Approve this resort?',
        text: 'This will approve the whole property.',
        type: 'warning',
        showCancelButton: true,
        confirmButtonText: 'Approve Property',
        cancelButtonText: 'Cancel'
    }).then((result) => {
        if (result.value) updatePropertyStatus(id, 'approved', button);
    });
}

function promptPropertyRejection(id, button) {
    swal({
        title: 'Reject this resort?',
        text: 'This will reject the whole property.',
        type: 'warning',
        input: 'textarea',
        inputPlaceholder: 'Enter the rejection reason',
        showCancelButton: true,
        confirmButtonText: 'Reject Property',
        cancelButtonText: 'Cancel',
        inputValidator: (reason) => !$.trim(reason || '') && 'Please enter a rejection reason.'
    }).then((result) => {
        if (result.value) updatePropertyStatus(id, 'rejected', button, $.trim(result.value));
    });
}

function updatePropertyStatus(id, status, button, rejectionReason) {
    const data = {
        property_id: id,
        status,
        property_price: 0,
        property_weekend_price: 0,
        property_weekend_night_price: 0,
        customer_morning_prices: 0,
        customer_night_prices: 0,
        owner_weekday_prices: 0,
        owner_weekend_prices: 0,
        owner_weekend_night_price: 0,
        owner_morning_prices: 0,
        owner_night_prices: 0,
        weekend_midday_price: 0,
        weekday_midday_price: 0,
        weekday_evening_price: 0,
        owner_weekend_midday_price: 0,
        owner_weekday_midday_price: 0,
        owner_weekday_evening_price: 0
    };
    if (status === 'rejected') data.property_rejected_reason = rejectionReason;

    apiRequest({
        method: 'PUT',
        path: '/admin/update-property-status',
        btn: button,
        data,
        onSuccess: () => {
            swal({
                title: status === 'approved' ? 'Property Approved' : 'Property Rejected',
                timer: 1800,
                type: 'success',
                showConfirmButton: false
            });
            getPropertiesByStatus();
        }
    });
}

function updateOwnerPercentage(id) {
    const input = document.getElementById(`pct_${id}`);
    if (!input.checkValidity()) return input.reportValidity();

    const $status = $(`#pct_status_${id}`).removeClass('text-success text-danger').text('Saving...');
    apiRequest({
        method: 'PUT',
        path: '/admin/update-owner-percentage',
        btn: `#pct_btn_${id}`,
        data: { property_id: id, owner_percentage: parseFloat(input.value) },
        onSuccess: (res) => {
            $status.addClass('text-success fw-semibold').text('Saved!');
            swal({ title: 'Updated', text: res.message || 'Owner percentage updated.', timer: 1800, type: 'success', showConfirmButton: false });
        },
        onError: (msg) => {
            $status.addClass('text-danger').text(msg);
            swal({ title: 'Error', text: msg, type: 'error' });
        }
    });
}

function addPropertyHike() {
    const form = document.getElementById('propertyHikeForm');
    if (!form.checkValidity()) return form.reportValidity();

    const startDate = $('#hike_start_date').val();
    const endDate = $('#hike_end_date').val();
    const title = $.trim($('#hike_title').val());

    if (endDate < startDate || !title) {
        return swal({ title: 'Invalid Dates', text: 'End date must be on or after start date.', type: 'error' });
    }

    apiRequest({
        method: 'PUT',
        path: '/admin/add-hike',
        btn: '#savePropertyHikeButton',
        data: {
            property_id: parseInt($('#hike_property_id').val(), 10),
            hike_title: title,
            hike_start_date: `${startDate} 00:00:00`,
            hike_end_date: `${endDate} 00:00:00`,
            hike_hours: parseInt($('#hike_hours').val(), 10),
            hike_percentile: parseInt($('#hike_percentile').val(), 10),
            owner_hike_percentile: parseInt($('#owner_hike_percentile').val(), 10)
        },
        onSuccess: (res) => {
            bootstrap.Modal.getOrCreateInstance(document.getElementById('propertyHikeModal')).hide();
            swal({ title: 'Hike Added', text: res.message || '', timer: 1800, type: 'success', showConfirmButton: false });
            getPropertiesByStatus();
        }
    });
}

function deleteHike(hikeId, propertyId) {
    swal({
        title: 'Delete property hike?',
        text: `Are you sure you want to delete hike #${hikeId}?`,
        type: 'warning',
        showCancelButton: true,
        confirmButtonText: 'Delete'
    }).then((res) => {
        if (!res.value) return;
        apiRequest({
            method: 'PUT',
            path: '/admin/update-hike-status',
            data: { hike_id: hikeId, property_id: propertyId },
            onSuccess: () => {
                swal({ title: 'Hike Deleted', timer: 1500, type: 'success', showConfirmButton: false });
                getPropertiesByStatus();
            }
        });
    });
}

function submitOfflineStatus() {
    apiRequest({
        method: 'PUT',
        path: '/admin/make-offline',
        btn: '#saveOfflineStatusButton',
        data: {
            property_id: parseInt($('#offline_property_id').val(), 10),
            offline_title: $.trim($('#property_reason_title').val()),
            offline_reason: $.trim($('#property_status_reason').val())
        },
        onSuccess: () => {
            bootstrap.Modal.getOrCreateInstance(document.getElementById('propertyOfflineModal')).hide();
            getPropertiesByStatus();
        }
    });
}

function movePropertyOnline(id) {
    apiRequest({
        method: 'PUT',
        path: `/admin/make-online?property_id=${encodeURIComponent(id)}`,
        onSuccess: getPropertiesByStatus
    });
}

function deleteProperty(id) {
    swal({
        title: 'Delete Resort?',
        text: 'This action cannot be undone. Proceed?',
        type: 'warning',
        showCancelButton: true,
        confirmButtonText: 'Yes, delete'
    }).then((res) => {
        if (!res.value) return;
        apiRequest({
            method: 'DELETE',
            path: `/admin/delete-property?property_id=${encodeURIComponent(id)}`,
            onSuccess: () => {
                $(`#farmhouse_${id}`).fadeOut(250, function () { $(this).remove(); });
                const $count = $('#region_wise_count');
                $count.text(Math.max(0, (parseInt($count.text(), 10) || 1) - 1));
                swal({ title: 'Resort Deleted', timer: 1500, type: 'success', showConfirmButton: false });
            }
        });
    });
}

// --- Room Management ---
function toggleRooms(propertyId) {
    const $box = $(`#cottage_rooms_${propertyId}`);
    if ($box.is(':visible')) return $box.slideUp(180);
    loadRooms(propertyId, false);
}

function loadRooms(propertyId, force) {
    const $box = $(`#cottage_rooms_${propertyId}`).slideDown(180);
    if (!force && ($box.data('loaded') || $box.data('loading'))) return;

    $box.data('loading', true).html('<div class="section-box text-muted small">Loading rooms...</div>');
    apiRequest({
        path: `/admin/room-details?property_id=${encodeURIComponent(propertyId)}`,
        onSuccess: (res) => {
            const rooms = res.results?.room_details || [];
            $box.data('loaded', true).html(renderRooms(propertyId, rooms));
        },
        onError: (msg) => $box.html(`<div class="alert alert-danger small mb-0">${esc(msg)}</div>`),
        onComplete: () => $box.data('loading', false)
    });
}

function renderRooms(propertyId, rooms) {
    if (!rooms.length) {
        return '<div class="section-box text-muted small">No rooms found for this resort.</div>';
    }

    const cards = rooms.map((r) => {
        const rid = parseInt(r.room_id, 10);
        if (!isFinite(rid)) return '';

        const prices = parseJsonSafe(r.hourly_prices, {});
        roomPricesCache[rid] = prices;
        const status = String(r.room_status || 'in_progress');
        const statusClass = STATUS_STYLES[status] || 'bg-warning text-dark';
        const imageUrls = asArray(r.room_images);
        const roomImages = imageUrls.length
            ? `<div id="room_images_${rid}" class="carousel slide room-image-carousel" aria-label="Room images">
                <div class="carousel-inner">
                    ${imageUrls.map((url, index) => `
                        <div class="carousel-item ${index === 0 ? 'active' : ''}">
                            <img src="${escAttr(url.attribute_value || url.url || url)}" class="d-block w-100 room-image-slide" alt="${escAttr(url.attribute_name || `Room image ${index + 1}`)}">
                        </div>
                    `).join('')}
                </div>
                ${imageUrls.length > 1 ? `
                    <button class="carousel-control-prev" type="button" data-bs-target="#room_images_${rid}" data-bs-slide="prev" aria-label="Previous image">
                        <span class="carousel-control-prev-icon" aria-hidden="true"></span>
                    </button>
                    <button class="carousel-control-next" type="button" data-bs-target="#room_images_${rid}" data-bs-slide="next" aria-label="Next image">
                        <span class="carousel-control-next-icon" aria-hidden="true"></span>
                    </button>
                ` : ''}
            </div>`
            : '<div class="room-images-empty small text-muted">No room images</div>';
        const hourlyPrices = [
            ['3 hours', prices.price_3_hrs],
            ['6 hours', prices.price_6_hrs],
            ['12 hours', prices.price_12_hrs],
            ['24 hours', prices.price_24_hrs],
            ['Above 24 hours', prices.price_above_24_hrs]
        ].filter(([, value]) => value !== null && value !== undefined && value !== '');

        return `
        <div class="card_room border shadow-none mb-3">
            <div class="card-header bg-white d-flex justify-content-between align-items-center">
                <span class="fw-semibold text-dark">${esc(r.room_name || r.room_type || `Room ${rid}`)} <span class="text-muted fw-normal">· ${esc(r.room_capacity ?? 0)} guests</span></span>
                <span class="badge ${statusClass} text-uppercase">${esc(status.replace('_', ' '))}</span>
            </div>
            <div class="card-body">
                <div class="row g-2 align-items-stretch">
                    <div class="col-lg-3 col-md-4">${roomImages}</div>
                    <div class="col-lg-4 col-md-4">
                        <div class="room-info-panel">
                            <div class="room-info-title">ROOM DETAILS</div>
                            <label class="visually-hidden" for="r_type_${rid}">Room type</label>
                            <input type="text" class="form-control form-control-sm mb-2" id="r_type_${rid}" value="${escAttr(r.room_type || 'Standard')}" aria-label="Room type" required>
                            <label class="visually-hidden" for="r_cap_${rid}">Room capacity</label>
                            <input type="number" class="form-control form-control-sm" id="r_cap_${rid}" min="0" step="1" value="${escAttr(r.room_capacity ?? 0)}" aria-label="Room capacity" required>
                        </div>
                    </div>
                    <div class="col-lg-5 col-md-4">
                        <div class="room-info-panel">
                            <div class="room-info-title">PRICES</div>
                            <div class="row g-2">
                                <div class="col-sm-6">
                                    <label class="form-label small mb-1" for="r_wkday_${rid}">Weekday (₹)</label>
                                    <input type="number" class="form-control form-control-sm" id="r_wkday_${rid}" min="0" step="any" value="${escAttr(prices.weekday_price ?? 0)}" required>
                                </div>
                                <div class="col-sm-6">
                                    <label class="form-label small mb-1" for="r_wkend_${rid}">Weekend (₹)</label>
                                    <input type="number" class="form-control form-control-sm" id="r_wkend_${rid}" min="0" step="any" value="${escAttr(prices.weekend_price ?? 0)}" required>
                                </div>
                            </div>
                            ${hourlyPrices.length ? `<div class="d-flex flex-wrap gap-2 mt-2">${hourlyPrices.map(([label, price]) => `<span class="room-info-line mb-0">${esc(label)}: ${esc(price)}</span>`).join('')}</div>` : ''}
                        </div>
                    </div>
                </div>
                <div class="d-flex flex-wrap justify-content-end align-items-center gap-2 mt-2 pt-2 border-top">
                    <label class="visually-hidden" for="r_status_${rid}">Room status</label>
                    <select class="form-select form-select-sm" id="r_status_${rid}" style="width:auto;">
                        ${['in_progress', 'approved', 'rejected'].map(s => `<option value="${s}" ${status === s ? 'selected' : ''}>${s.replace('_', ' ').toUpperCase()}</option>`).join('')}
                    </select>
                    <button type="button" class="btn btn-sm btn-primary px-3 room-btn-${rid}" data-action="save-room" data-id="${propertyId}" data-room-id="${rid}">Save</button>
                    <button type="button" class="btn btn-sm btn-outline-danger px-3 room-btn-${rid}" data-action="save-room" data-id="${propertyId}" data-room-id="${rid}" data-status="rejected">Reject</button>
                    <button type="button" class="btn btn-sm btn-success px-3 room-btn-${rid}" data-action="save-room" data-id="${propertyId}" data-room-id="${rid}" data-status="approved">Approve</button>
                </div>
            </div>
        </div>`;
    }).join('');

    return `<div class="section-box"><h6 class="fw-bold text-dark mb-3"><i class="mdi mdi-door-open text-primary me-1"></i>Room Management (${rooms.length})</h6>${cards}</div>`;
}

function saveRoom(propertyId, roomId, explicitStatus) {
    const inputs = ['r_type_', 'r_cap_', 'r_wkday_', 'r_wkend_'].map(prefix => document.getElementById(prefix + roomId));
    const invalid = inputs.find(el => !el.checkValidity());
    if (invalid) return invalid.reportValidity();

    const [typeEl, capEl, wkdayEl, wkendEl] = inputs;
    const hourlyPrices = {
        ...roomPricesCache[roomId],
        hourly_booking_allowed: 'no',
        price_type: 'hour_price',
        price_3_hrs: 0,
        price_6_hrs: 0,
        price_12_hrs: 0,
        price_24_hrs: 0,
        price_above_24_hrs: 0,
        weekday_price: parseFloat(wkdayEl.value),
        weekend_price: parseFloat(wkendEl.value)
    };

    apiRequest({
        method: 'PUT',
        path: '/admin/update-room-details',
        btn: `.room-btn-${roomId}`,
        data: {
            property_id: propertyId,
            room_id: roomId,
            room_type: $.trim(typeEl.value),
            room_capacity: parseInt(capEl.value, 10),
            room_status: explicitStatus || $(`#r_status_${roomId}`).val(),
            hourly_prices: hourlyPrices
        },
        onSuccess: (res) => {
            swal({ title: 'Room Updated', text: res.message || '', timer: 1800, type: 'success', showConfirmButton: false });
            loadRooms(propertyId, true);
        }
    });
}