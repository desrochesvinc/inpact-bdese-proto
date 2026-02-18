/**
 * period-picker.js — Sélecteur de période réutilisable avec comparaison intégrée
 *
 * Utilisation :
 *   1. Inclure <script src="script.js"> puis <script src="period-picker.js"> dans la page
 *   2. Appeler PeriodPicker.init(containerId, callback)
 *      - containerId : l'id du div où injecter le picker
 *      - callback(rangeA, rangeB) : appelé quand la période change
 *        rangeA = {anneeDebut, moisDebut, anneeFin, moisFin}
 *        rangeB = null (pas de comparaison) ou même format
 *   3. Le CSS est dans style.css (classes .period-picker-*, .pp-*)
 */

var PeriodPicker = (function() {

    var moisCourts = ['Jan', 'Fév', 'Mar', 'Avr', 'Mai', 'Juin', 'Juil', 'Août', 'Sep', 'Oct', 'Nov', 'Déc'];

    // État interne — Période A
    var _callback = null;
    var _containerId = null;
    var _currentPreset = 'ytd';
    var _startYear = '2025';
    var _startMonth = 0;
    var _endYear = '2025';
    var _endMonth = 11;

    // État interne — Période B (comparaison)
    var _compareActive = false;
    var _bStartYear = '2024';
    var _bStartMonth = 0;
    var _bEndYear = '2024';
    var _bEndMonth = 11;

    function _el(selector) {
        var container = document.getElementById(_containerId);
        if (!container) return null;
        return container.querySelector(selector);
    }

    function init(containerId, callback) {
        _containerId = containerId;
        _callback = callback;

        var container = document.getElementById(containerId);
        if (!container) return;

        container.className = 'period-picker';
        container.innerHTML = _buildHTML();

        // Fermer au clic extérieur
        document.addEventListener('click', function(e) {
            if (!e.target.closest('#' + containerId)) {
                _closePopover();
            }
        });

        // Init par défaut : Année 2025
        _applyPreset('ytd');
        _updateLabel();
    }

    function _buildHTML() {
        return '<button type="button" class="period-picker-btn" onclick="PeriodPicker.toggle(event)">' +
            '<span class="period-picker-icon">📅</span>' +
            '<span class="period-picker-label">Année 2025</span>' +
            '<span class="period-picker-chevron">▾</span>' +
        '</button>' +
        '<div class="period-picker-popover">' +
            '<div class="pp-layout">' +
                '<div class="pp-presets">' +
                    '<button type="button" class="pp-preset-item active" data-preset="ytd" onclick="PeriodPicker.selectPreset(\'ytd\')">Depuis le début de l\'année</button>' +
                    '<button type="button" class="pp-preset-item" data-preset="12m" onclick="PeriodPicker.selectPreset(\'12m\')">12 derniers mois</button>' +
                    '<button type="button" class="pp-preset-item" data-preset="curMonth" onclick="PeriodPicker.selectPreset(\'curMonth\')">Mois en cours</button>' +
                    '<button type="button" class="pp-preset-item" data-preset="lastMonth" onclick="PeriodPicker.selectPreset(\'lastMonth\')">Mois dernier</button>' +
                    '<button type="button" class="pp-preset-item" data-preset="curQ" onclick="PeriodPicker.selectPreset(\'curQ\')">Trimestre en cours</button>' +
                    '<button type="button" class="pp-preset-item" data-preset="lastQ" onclick="PeriodPicker.selectPreset(\'lastQ\')">Trimestre dernier</button>' +
                    '<button type="button" class="pp-preset-item" data-preset="lastYear" onclick="PeriodPicker.selectPreset(\'lastYear\')">L\'année dernière</button>' +
                    '<button type="button" class="pp-preset-item" data-preset="custom" onclick="PeriodPicker.selectPreset(\'custom\')">Période personnalisée</button>' +
                '</div>' +
                '<div class="pp-dates-panel">' +
                    '<div class="pp-date-row">' +
                        '<div class="pp-date-field">' +
                            '<label>De</label>' +
                            '<div class="pp-date-input-wrap">' +
                                '<input type="text" class="pp-date-input pp-date-from" placeholder="MM/AAAA" maxlength="7">' +
                                '<span class="pp-date-icon">📅</span>' +
                            '</div>' +
                        '</div>' +
                        '<span class="pp-date-separator">→</span>' +
                        '<div class="pp-date-field">' +
                            '<label>À</label>' +
                            '<div class="pp-date-input-wrap">' +
                                '<input type="text" class="pp-date-input pp-date-to" placeholder="MM/AAAA" maxlength="7">' +
                                '<span class="pp-date-icon">📅</span>' +
                            '</div>' +
                        '</div>' +
                    '</div>' +
                '</div>' +
            '</div>' +
            /* Comparaison — pleine largeur entre layout et actions */
            '<div class="pp-compare-toggle">' +
                '<label class="pp-compare-label">' +
                    '<input type="checkbox" class="pp-compare-checkbox" onchange="PeriodPicker.toggleCompare()">' +
                    '<span>Comparer avec une autre période</span>' +
                '</label>' +
            '</div>' +
            '<div class="pp-compare-section" style="display:none;">' +
                '<div class="pp-date-row">' +
                    '<div class="pp-date-field">' +
                        '<label>De</label>' +
                        '<div class="pp-date-input-wrap pp-compare-wrap">' +
                            '<input type="text" class="pp-date-input pp-date-from-b" placeholder="MM/AAAA" maxlength="7">' +
                            '<span class="pp-date-icon">📅</span>' +
                        '</div>' +
                    '</div>' +
                    '<span class="pp-date-separator">→</span>' +
                    '<div class="pp-date-field">' +
                        '<label>À</label>' +
                        '<div class="pp-date-input-wrap pp-compare-wrap">' +
                            '<input type="text" class="pp-date-input pp-date-to-b" placeholder="MM/AAAA" maxlength="7">' +
                            '<span class="pp-date-icon">📅</span>' +
                        '</div>' +
                    '</div>' +
                '</div>' +
            '</div>' +
            '<div class="pp-actions">' +
                '<button type="button" class="pp-btn-apply" onclick="PeriodPicker.apply()">Appliquer</button>' +
                '<button type="button" class="pp-btn-cancel" onclick="PeriodPicker.cancel()">Annuler</button>' +
            '</div>' +
        '</div>';
    }

    function toggle(event) {
        event.stopPropagation();
        var popover = _el('.period-picker-popover');
        var btn = _el('.period-picker-btn');
        if (!popover || !btn) return;
        var isOpen = popover.classList.contains('open');

        _closePopover();

        if (!isOpen) {
            popover.classList.add('open');
            btn.classList.add('open');
            _syncDateInputs();
            _syncCompareDateInputs();
            // Sync checkbox state
            var cb = _el('.pp-compare-checkbox');
            if (cb) cb.checked = _compareActive;
            var section = _el('.pp-compare-section');
            if (section) section.style.display = _compareActive ? 'block' : 'none';
        }
    }

    function _closePopover() {
        var popover = _el('.period-picker-popover');
        if (popover) popover.classList.remove('open');
        var btn = _el('.period-picker-btn');
        if (btn) btn.classList.remove('open');
    }

    function toggleCompare() {
        var cb = _el('.pp-compare-checkbox');
        var section = _el('.pp-compare-section');
        if (!cb || !section) return;

        var active = cb.checked;
        section.style.display = active ? 'block' : 'none';

        // Si on vient d'activer, pré-remplir avec suggestion intelligente
        if (active) {
            _suggestCompareRange();
            _syncCompareDateInputs();
        }
    }

    // Suggestion intelligente : même durée, période précédente
    function _suggestCompareRange() {
        var startVal = parseInt(_startYear) * 12 + _startMonth;
        var endVal = parseInt(_endYear) * 12 + _endMonth;
        var duration = endVal - startVal; // en mois

        // Période B = même durée, juste avant la période A
        var bEndVal = startVal - 1;
        var bStartVal = bEndVal - duration;

        // Vérifier que c'est dans les données disponibles (2023+)
        if (bStartVal < 2023 * 12) {
            bStartVal = 2023 * 12;
        }
        if (bEndVal < 2023 * 12) {
            bEndVal = 2023 * 12;
        }

        _bStartYear = String(Math.floor(bStartVal / 12));
        _bStartMonth = bStartVal % 12;
        _bEndYear = String(Math.floor(bEndVal / 12));
        _bEndMonth = bEndVal % 12;
    }

    function selectPreset(preset) {
        _currentPreset = preset;

        // Highlight
        var container = document.getElementById(_containerId);
        if (container) {
            container.querySelectorAll('.pp-preset-item').forEach(function(btn) {
                btn.classList.remove('active');
                if (btn.getAttribute('data-preset') === preset) {
                    btn.classList.add('active');
                }
            });
        }

        var range = _presetToRange(preset);
        if (range) {
            _startYear = range.anneeDebut;
            _startMonth = range.moisDebut;
            _endYear = range.anneeFin;
            _endMonth = range.moisFin;
            _syncDateInputs();

            // Si comparaison active, mettre à jour la suggestion B
            var cb = _el('.pp-compare-checkbox');
            if (cb && cb.checked) {
                _suggestCompareRange();
                _syncCompareDateInputs();
            }
        }
    }

    function _presetToRange(preset) {
        if (preset === 'ytd') {
            return { anneeDebut: '2025', moisDebut: 0, anneeFin: '2025', moisFin: 11 };
        } else if (preset === '12m') {
            return { anneeDebut: '2025', moisDebut: 0, anneeFin: '2025', moisFin: 11 };
        } else if (preset === 'curMonth') {
            return { anneeDebut: '2025', moisDebut: 11, anneeFin: '2025', moisFin: 11 };
        } else if (preset === 'lastMonth') {
            return { anneeDebut: '2025', moisDebut: 10, anneeFin: '2025', moisFin: 10 };
        } else if (preset === 'curQ') {
            return { anneeDebut: '2025', moisDebut: 9, anneeFin: '2025', moisFin: 11 };
        } else if (preset === 'lastQ') {
            return { anneeDebut: '2025', moisDebut: 6, anneeFin: '2025', moisFin: 8 };
        } else if (preset === 'lastYear') {
            return { anneeDebut: '2024', moisDebut: 0, anneeFin: '2024', moisFin: 11 };
        }
        return null; // custom
    }

    function _syncDateInputs() {
        var fromEl = _el('.pp-date-from');
        var toEl = _el('.pp-date-to');
        if (fromEl) fromEl.value = String(_startMonth + 1).padStart(2, '0') + '/' + _startYear;
        if (toEl) toEl.value = String(_endMonth + 1).padStart(2, '0') + '/' + _endYear;
    }

    function _syncCompareDateInputs() {
        var fromEl = _el('.pp-date-from-b');
        var toEl = _el('.pp-date-to-b');
        if (fromEl) fromEl.value = String(_bStartMonth + 1).padStart(2, '0') + '/' + _bStartYear;
        if (toEl) toEl.value = String(_bEndMonth + 1).padStart(2, '0') + '/' + _bEndYear;
    }

    function _parseDateInput(val) {
        var parts = val.split('/');
        if (parts.length !== 2) return null;
        var m = parseInt(parts[0], 10);
        var y = parts[1];
        if (isNaN(m) || m < 1 || m > 12 || y.length !== 4) return null;
        if (!bdeseParAnnee[y]) return null;
        return { mois: m - 1, annee: y };
    }

    function _autoSwapRange(sy, sm, ey, em) {
        var startVal = parseInt(sy) * 12 + sm;
        var endVal = parseInt(ey) * 12 + em;
        if (endVal < startVal) {
            return { sy: ey, sm: em, ey: sy, em: sm };
        }
        return { sy: sy, sm: sm, ey: ey, em: em };
    }

    function apply() {
        var fromEl = _el('.pp-date-from');
        var toEl = _el('.pp-date-to');
        if (!fromEl || !toEl) return;

        var from = _parseDateInput(fromEl.value);
        var to = _parseDateInput(toEl.value);
        if (!from || !to) return;

        // Période A
        var swapped = _autoSwapRange(from.annee, from.mois, to.annee, to.mois);
        _startYear = swapped.sy;
        _startMonth = swapped.sm;
        _endYear = swapped.ey;
        _endMonth = swapped.em;

        // Période B (comparaison)
        var cb = _el('.pp-compare-checkbox');
        _compareActive = cb && cb.checked;

        var rangeB = null;
        if (_compareActive) {
            var fromBEl = _el('.pp-date-from-b');
            var toBEl = _el('.pp-date-to-b');
            if (fromBEl && toBEl) {
                var fromB = _parseDateInput(fromBEl.value);
                var toB = _parseDateInput(toBEl.value);
                if (fromB && toB) {
                    var swappedB = _autoSwapRange(fromB.annee, fromB.mois, toB.annee, toB.mois);
                    _bStartYear = swappedB.sy;
                    _bStartMonth = swappedB.sm;
                    _bEndYear = swappedB.ey;
                    _bEndMonth = swappedB.em;
                    rangeB = {
                        anneeDebut: _bStartYear,
                        moisDebut: _bStartMonth,
                        anneeFin: _bEndYear,
                        moisFin: _bEndMonth
                    };
                }
            }
        }

        _closePopover();
        _updateLabel();

        if (_callback) {
            _callback(getRange(), rangeB);
        }
    }

    function cancel() {
        _closePopover();
    }

    function getRange() {
        return {
            anneeDebut: _startYear,
            moisDebut: _startMonth,
            anneeFin: _endYear,
            moisFin: _endMonth
        };
    }

    function getCompareRange() {
        if (!_compareActive) return null;
        return {
            anneeDebut: _bStartYear,
            moisDebut: _bStartMonth,
            anneeFin: _bEndYear,
            moisFin: _bEndMonth
        };
    }

    function isCompareActive() {
        return _compareActive;
    }

    function _formatRangeLabel(ay, am, ey, em) {
        if (ay === ey && am === 0 && em === 11) {
            return 'Année ' + ay;
        } else if (ay === ey && am === em) {
            return bdese2025.moisLabels[am] + ' ' + ay;
        } else {
            return moisCourts[am] + ' ' + ay.slice(-2) +
                ' — ' + moisCourts[em] + ' ' + ey.slice(-2);
        }
    }

    function _updateLabel() {
        var label = _el('.period-picker-label');
        if (!label) return;

        var text = _formatRangeLabel(_startYear, _startMonth, _endYear, _endMonth);

        if (_compareActive) {
            var textB = _formatRangeLabel(_bStartYear, _bStartMonth, _bEndYear, _bEndMonth);
            text += '  vs  ' + textB;
        }

        label.textContent = text;
    }

    function _applyPreset(preset) {
        _currentPreset = preset;
        var range = _presetToRange(preset);
        if (range) {
            _startYear = range.anneeDebut;
            _startMonth = range.moisDebut;
            _endYear = range.anneeFin;
            _endMonth = range.moisFin;
        }
    }

    // API publique
    return {
        init: init,
        toggle: toggle,
        selectPreset: selectPreset,
        toggleCompare: toggleCompare,
        apply: apply,
        cancel: cancel,
        getRange: getRange,
        getCompareRange: getCompareRange,
        isCompareActive: isCompareActive
    };

})();
