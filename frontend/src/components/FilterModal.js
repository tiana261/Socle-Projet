import React from "react";
import "./FilterModal.css";

function FilterModal({ onClose, onApply }) {
  const handleCancel = () => {
    onClose();
  };

  const handleApply = () => {
    // Handle filter application logic here
    onApply();
    onClose();
  };

  return (
    <div className="filter-modal-container">
      <div className="filter-modal-header">
        <div className="filter-modal-head">
          <div className="filter-modal-title-section">
            <div className="filter-modal-title">
              Select filter to apply
            </div>
          </div>
          <button
            className="filter-modal-close-button"
            onClick={onClose}
            aria-label="Close filter modal"
          >
            <img
              src="https://api.builder.io/api/v1/image/assets/TEMP/200913f852e7b55a83e1df2ca350e9ef0303f090?placeholderIfAbsent=true"
              alt="Close"
              className="filter-modal-close-icon"
            />
          </button>
        </div>
      </div>

      <div className="filter-modal-content">
        <div className="filter-modal-form-detail">
          <div className="filter-modal-form-category">
            <div className="filter-modal-row">
              <div className="filter-modal-form-section">
                <div className="filter-modal-column">
                  <div className="filter-modal-label">
                    <div className="filter-modal-label-text">
                      Code Prefix
                    </div>
                  </div>
                  <div className="filter-modal-form-input">
                    <div className="filter-modal-input-container">
                      <div className="filter-modal-placeholder">
                        Find item...
                      </div>
                      <div className="filter-modal-search-icon">
                        <img
                          src="https://api.builder.io/api/v1/image/assets/TEMP/5a894d924b0e79a24fe9f4fe9c7f69ab068177fc?placeholderIfAbsent=true"
                          alt="Search"
                          className="filter-modal-search-icon-img"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="filter-modal-form-section">
                <div className="filter-modal-column">
                  <div className="filter-modal-label">
                    <div className="filter-modal-label-text">
                      Global Status
                    </div>
                  </div>
                  <div className="filter-modal-form-input">
                    <div className="filter-modal-input-container">
                      <div className="filter-modal-placeholder">
                        Find item...
                      </div>
                      <div className="filter-modal-search-icon">
                        <img
                          src="https://api.builder.io/api/v1/image/assets/TEMP/5a894d924b0e79a24fe9f4fe9c7f69ab068177fc?placeholderIfAbsent=true"
                          alt="Search"
                          className="filter-modal-search-icon-img"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="filter-modal-form-section">
                <div className="filter-modal-column">
                  <div className="filter-modal-label">
                    <div className="filter-modal-label-text">
                      Approver
                    </div>
                  </div>
                  <div className="filter-modal-form-input">
                    <div className="filter-modal-input-container">
                      <div className="filter-modal-placeholder">
                        Find item...
                      </div>
                      <div className="filter-modal-search-icon">
                        <img
                          src="https://api.builder.io/api/v1/image/assets/TEMP/5a894d924b0e79a24fe9f4fe9c7f69ab068177fc?placeholderIfAbsent=true"
                          alt="Search"
                          className="filter-modal-search-icon-img"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="filter-modal-form-section">
                <div className="filter-modal-column">
                  <div className="filter-modal-label">
                    <div className="filter-modal-label-text">
                      Reviewer
                    </div>
                  </div>
                  <div className="filter-modal-form-input">
                    <div className="filter-modal-input-container">
                      <div className="filter-modal-placeholder">
                        Find item...
                      </div>
                      <div className="filter-modal-search-icon">
                        <img
                          src="https://api.builder.io/api/v1/image/assets/TEMP/5a894d924b0e79a24fe9f4fe9c7f69ab068177fc?placeholderIfAbsent=true"
                          alt="Search"
                          className="filter-modal-search-icon-img"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="filter-modal-form-section">
                <div className="filter-modal-column">
                  <div className="filter-modal-label">
                    <div className="filter-modal-label-text">
                      Writer
                    </div>
                  </div>
                  <div className="filter-modal-form-input">
                    <div className="filter-modal-input-container">
                      <div className="filter-modal-placeholder">
                        Find item...
                      </div>
                      <div className="filter-modal-search-icon">
                        <img
                          src="https://api.builder.io/api/v1/image/assets/TEMP/5a894d924b0e79a24fe9f4fe9c7f69ab068177fc?placeholderIfAbsent=true"
                          alt="Search"
                          className="filter-modal-search-icon-img"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="filter-modal-footer">
        <div className="filter-modal-actions">
          <button
            className="filter-modal-cancel-button"
            onClick={handleCancel}
          >
            <div className="filter-modal-cancel-text">
              Cancel
            </div>
          </button>
          <button
            className="filter-modal-apply-button"
            onClick={handleApply}
          >
            <div className="filter-modal-apply-text">
              Apply
            </div>
          </button>
        </div>
      </div>
    </div>
  );
}

export default FilterModal;
