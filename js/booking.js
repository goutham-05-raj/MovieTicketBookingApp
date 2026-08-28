/* ============================================================
   CineVerse — Premium Cinema Booking UI
   js/booking.js — Seat Map, Booking Summary, Checkout, Modal
   ============================================================ */

(function () {
  'use strict';

  /* ── Data ─────────────────────────────────────────────────────────── */

  const SEAT_PRICES = { premium: 450, standard: 250 };

  const BOOKING_CONTEXT = {
    movie:    'Interstellar Odyssey',
    date:     '15 July 2025',
    showtime: '7:30 PM',
    theatre:  'CineWave PVR – Screen 4'
  };

  /** In-memory array of selected seats.
   *  Each entry: { id: 'B4', type: 'premium'|'standard', price: 450 }
   */
  let selectedSeats = [];

  /* ── Seat Grid Generation ─────────────────────────────────────────── */

  const OCCUPIED_SET = new Set([
    'A3','A9','B5','C7','D2',
    'E11','F4','G8','H1','I6',
    'J3','K10','L5','M7'
  ]);

  function classifySeat(rowIdx, colIdx) {
    const id = `${'ABCDEFGHIJKLMN'[rowIdx]}${colIdx + 1}`;
    if (OCCUPIED_SET.has(id)) return 'occupied';
    if (rowIdx <= 3)          return 'premium';   // rows A–D
    return 'standard';
  }

  function generateSeatGrid() {
    const rows = 'ABCDEFGHIJKLMN'.split('');
    return rows.map((row, rIdx) => ({
      row,
      seats: Array.from({ length: 14 }, (_, cIdx) => ({
        id:   `${row}${cIdx + 1}`,
        type: classifySeat(rIdx, cIdx)
      }))
    }));
  }

  const SEAT_DATA = generateSeatGrid();

  /* ── Seat Map Rendering ───────────────────────────────────────────── */

  function renderSeatMap(container) {
    if (!container) return;
    container.innerHTML = '';

    SEAT_DATA.forEach(({ row, seats }) => {
      const rowEl = document.createElement('div');
      rowEl.className = 'seat-row';
      rowEl.setAttribute('role', 'group');
      rowEl.setAttribute('aria-label', `Row ${row}`);

      // Row label
      const label = document.createElement('span');
      label.className = 'seat-row-label';
      label.textContent = row;
      label.setAttribute('aria-hidden', 'true');
      rowEl.appendChild(label);

      // Seat cells
      seats.forEach(seatObj => {
        const cell = document.createElement('button');
        cell.className = `seat-cell seat-${seatObj.type}`;
        cell.textContent = seatObj.id;
        cell.setAttribute('aria-label',
          `Seat ${seatObj.id} — ${capitalise(seatObj.type)}${seatObj.type === 'occupied' ? ' (unavailable)' : ''}`
        );
        cell.setAttribute('aria-pressed', 'false');
        if (seatObj.type === 'occupied') {
          cell.setAttribute('disabled', 'true');
          cell.setAttribute('aria-disabled', 'true');
        }
        cell.addEventListener('click', () => handleSeatClick(cell, seatObj));
        rowEl.appendChild(cell);
      });

      container.appendChild(rowEl);
    });
  }

  /* ── Seat Toggle ──────────────────────────────────────────────────── */

  function handleSeatClick(cell, seatObj) {
    // Req 13.6 — occupied seats are inert
    if (seatObj.type === 'occupied') return;

    if (cell.classList.contains('selected')) {
      // Deselect — Req 13.5
      cell.classList.remove('selected');
      cell.setAttribute('aria-pressed', 'false');
      selectedSeats = selectedSeats.filter(s => s.id !== seatObj.id);
    } else {
      // Select — Req 13.4
      cell.classList.add('selected');
      cell.setAttribute('aria-pressed', 'true');
      selectedSeats.push({
        id:    seatObj.id,
        type:  seatObj.type,
        price: SEAT_PRICES[seatObj.type]
      });
    }

    updateBookingSummary();
  }

  /* ── Booking Summary Update ───────────────────────────────────────── */
  /**
   * Rebuilds the .selected-seats-list and recalculates total cost.
   * Satisfies Req 14.2 (seat list), 14.3 (real-time total), 14.4 (per-seat prices),
   * and 13.8 (real-time DOM update without page reload).
   */
  function updateBookingSummary() {
    const listContainer = document.getElementById('selected-seats-list');
    const totalAmountEl = document.getElementById('total-amount');

    if (!listContainer || !totalAmountEl) return;

    // Clear previous content
    listContainer.innerHTML = '';

    if (selectedSeats.length === 0) {
      // Show placeholder
      const placeholder = document.createElement('p');
      placeholder.className = 'no-seats-msg';
      placeholder.textContent = 'No seats selected yet.';
      listContainer.appendChild(placeholder);
      totalAmountEl.textContent = '₹0';
      return;
    }

    // Render one list item per selected seat — Req 14.2
    selectedSeats.forEach(seat => {
      const item = document.createElement('div');
      item.className = 'selected-seat-item';

      const seatLabel = document.createElement('span');
      seatLabel.className = 'seat-label';
      seatLabel.textContent = `${seat.id} (${capitalise(seat.type)})`;

      const seatPrice = document.createElement('span');
      seatPrice.className = 'seat-price';
      seatPrice.textContent = `₹${seat.price}`;

      item.appendChild(seatLabel);
      item.appendChild(seatPrice);
      listContainer.appendChild(item);
    });

    // Compute total — Req 14.3 / Property 16: (N × 450) + (M × 250)
    const total = selectedSeats.reduce((sum, s) => sum + s.price, 0);
    totalAmountEl.textContent = `₹${total}`;
  }

  /* ── Checkout Form Validation ─────────────────────────────────────── */

  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  function readFormData() {
    return {
      name:    (document.getElementById('field-name')?.value     ?? '').trim(),
      email:   (document.getElementById('field-email')?.value    ?? '').trim(),
      phone:   (document.getElementById('field-phone')?.value    ?? '').trim(),
      payment: document.querySelector('input[name="payment"]:checked')?.value ?? ''
    };
  }

  function validateForm(formData) {
    const errors = {};
    if (!formData.name)                errors.name    = 'Full name is required';
    if (!isValidEmail(formData.email)) errors.email   = 'A valid email address is required';
    if (!formData.phone)               errors.phone   = 'Phone number is required';
    if (!formData.payment)             errors.payment = 'Please select a payment method';
    if (selectedSeats.length === 0)    errors.seats   = 'Please select at least one seat before proceeding';
    return errors;
  }

  function clearErrors() {
    document.querySelectorAll('.field-error').forEach(el => { el.textContent = ''; });
    const seatsError = document.querySelector('.seats-error');
    if (seatsError) seatsError.classList.remove('visible');
  }

  function displayErrors(errors) {
    clearErrors();
    const fieldMap = { name: 'error-name', email: 'error-email', phone: 'error-phone', payment: 'error-payment' };
    Object.entries(errors).forEach(([key, message]) => {
      if (key === 'seats') {
        const seatsError = document.querySelector('.seats-error');
        if (seatsError) {
          seatsError.textContent = message;
          seatsError.classList.add('visible');
        }
      } else {
        const errorEl = document.getElementById(fieldMap[key]);
        if (errorEl) errorEl.textContent = message;
      }
    });
  }

  function handleFormSubmit(e) {
    e.preventDefault();
    const formData = readFormData();
    const errors   = validateForm(formData);
    displayErrors(errors);
    if (Object.keys(errors).length === 0) {
      showConfirmationModal();
    }
  }

  /* ── Confirmation Modal ───────────────────────────────────────────── */

  function generateBookingRef() {
    return 'CW-2025-' + Math.random().toString(36).toUpperCase().slice(2, 7);
  }

  function showConfirmationModal() {
    const modal   = document.getElementById('confirmation-modal');
    const modalBox = modal?.querySelector('.modal-box');
    if (!modal || !modalBox) return;

    const total    = selectedSeats.reduce((sum, s) => sum + s.price, 0);
    const seatList = selectedSeats.map(s => `${s.id} (${capitalise(s.type)})`).join(', ');
    const bookingRef = generateBookingRef();

    modalBox.innerHTML = `
      <button class="modal-close confirm-close" aria-label="Close confirmation">&times;</button>
      <div class="modal-icon" aria-hidden="true">🎬</div>
      <p class="modal-brand">CineVerse</p>
      <p class="modal-checkmark" aria-live="polite">✓ Your booking is confirmed</p>
      <h2 class="modal-movie-title">${escapeHtml(BOOKING_CONTEXT.movie)}</h2>
      <div class="modal-details">
        <div class="modal-detail-row">
          <span class="label">Date</span>
          <span class="value">${escapeHtml(BOOKING_CONTEXT.date)}</span>
        </div>
        <div class="modal-detail-row">
          <span class="label">Showtime</span>
          <span class="value">${escapeHtml(BOOKING_CONTEXT.showtime)}</span>
        </div>
        <div class="modal-detail-row">
          <span class="label">Theatre</span>
          <span class="value">${escapeHtml(BOOKING_CONTEXT.theatre)}</span>
        </div>
        <div class="modal-detail-row">
          <span class="label">Seats</span>
          <span class="value">${escapeHtml(seatList)}</span>
        </div>
      </div>
      <p class="modal-total">₹${total}</p>
      <p class="modal-ref">Booking Ref: ${bookingRef}</p>
      <button class="btn btn-primary confirm-close modal-done-btn">Done</button>
    `;

    modal.classList.add('open');

    // Wire close buttons
    modalBox.querySelectorAll('.confirm-close').forEach(btn => {
      btn.addEventListener('click', () => modal.classList.remove('open'));
    });

    // Close on backdrop click
    modal.querySelector('.modal-backdrop')?.addEventListener('click', () => {
      modal.classList.remove('open');
    });
  }

  /* ── Utilities ────────────────────────────────────────────────────── */

  function capitalise(str) {
    return str.charAt(0).toUpperCase() + str.slice(1);
  }

  /** Minimal HTML-escape to prevent XSS from data values */
  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  /* ── Bootstrap ────────────────────────────────────────────────────── */

  document.addEventListener('DOMContentLoaded', () => {
    // Render seat map
    renderSeatMap(document.getElementById('seat-grid'));

    // Populate booking summary initial state (no seats selected yet)
    updateBookingSummary();

    // Populate summary fields from BOOKING_CONTEXT (in case they need dynamic override)
    const summaryMovie    = document.getElementById('summary-movie');
    const summaryDate     = document.getElementById('summary-date');
    const summaryShowtime = document.getElementById('summary-showtime');
    const summaryTheatre  = document.getElementById('summary-theatre');
    if (summaryMovie)    summaryMovie.textContent    = BOOKING_CONTEXT.movie;
    if (summaryDate)     summaryDate.textContent     = BOOKING_CONTEXT.date;
    if (summaryShowtime) summaryShowtime.textContent = BOOKING_CONTEXT.showtime;
    if (summaryTheatre)  summaryTheatre.textContent  = BOOKING_CONTEXT.theatre;

    // Checkout form
    const checkoutForm = document.querySelector('.checkout-form');
    checkoutForm?.addEventListener('submit', handleFormSubmit);

    // Modal close (static close button if it exists at load time)
    document.querySelector('.confirm-close')?.addEventListener('click', () => {
      document.getElementById('confirmation-modal')?.classList.remove('open');
    });
  });

})();
