import React from "react";
import "./CreateNewFile.css";

function CreateNewFile({ onClose }) {
  return (
    <div className="create-new-file">
      {/* Header */}
      <div className="header-section">
        <div className="header-content">
          <div className="header-text">
            <div className="header-title">Create new document</div>
          </div>
          <button className="close-button" onClick={onClose}>
            <img
              src="https://api.builder.io/api/v1/image/assets/TEMP/200913f852e7b55a83e1df2ca350e9ef0303f090?placeholderIfAbsent=true"
              alt="Close"
              className="close-icon"
            />
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="content-section">
        {/* Document Type Section */}
        <div className="document-type-section">
          <div className="section-header">
            <div className="section-title">Documents type</div>
          </div>

          <div className="document-type-table">
            {/* Table Header */}
            <div className="table-header">
              <div className="header-column document-type-col">
                <span>Document type</span>
                <img
                  src="https://api.builder.io/api/v1/image/assets/TEMP/81eaf423a1ccf1cd4d537251c6fdaf102d51329f?placeholderIfAbsent=true"
                  alt="Sort"
                  className="sort-icon"
                />
              </div>
              <div className="header-column code-col">
                <span>Code</span>
                <img
                  src="https://api.builder.io/api/v1/image/assets/TEMP/81eaf423a1ccf1cd4d537251c6fdaf102d51329f?placeholderIfAbsent=true"
                  alt="Sort"
                  className="sort-icon"
                />
              </div>
              <div className="header-column access-col">
                <span>Access original format</span>
                <img
                  src="https://api.builder.io/api/v1/image/assets/TEMP/6b0366fde255ef5ec8858094d80c9bfa46318d1d?placeholderIfAbsent=true"
                  alt="Sort"
                  className="sort-icon"
                />
              </div>
              <div className="header-column digit-col">
                <span>Digit</span>
                <img
                  src="https://api.builder.io/api/v1/image/assets/TEMP/6b0366fde255ef5ec8858094d80c9bfa46318d1d?placeholderIfAbsent=true"
                  alt="Sort"
                  className="sort-icon"
                />
              </div>
              <div className="header-column expiry-col">
                <span>Expiry year of documents</span>
                <img
                  src="https://api.builder.io/api/v1/image/assets/TEMP/81eaf423a1ccf1cd4d537251c6fdaf102d51329f?placeholderIfAbsent=true"
                  alt="Sort"
                  className="sort-icon"
                />
              </div>
              <div className="header-column action-col">
                <span>Action</span>
              </div>
            </div>

            {/* Table Content */}
            <div className="table-content">
              <div className="table-row">
                <div className="table-cell document-type-cell" data-label="Document type">
                  Distinct Technical Procedure (Annex)
                </div>
                <div className="table-cell code-cell" data-label="Code">SOP</div>
                <div className="table-cell access-cell" data-label="Access">YES</div>
                <div className="table-cell digit-cell" data-label="Digit">3</div>
                <div className="table-cell expiry-cell" data-label="Expiry">+2</div>
                <div className="table-cell action-cell" data-label="Action">
                  <div className="action-button">
                    <img
                      src="https://api.builder.io/api/v1/image/assets/TEMP/7d6cec3d04dd46427dcc06bece07c6af32051a65?placeholderIfAbsent=true"
                      alt="Info"
                      className="action-icon"
                    />
                  </div>
                </div>
              </div>

              <div className="table-row selected-row">
                <div className="table-cell document-type-cell" data-label="Document type">
                  Standard Operation Procedure
                </div>
                <div className="table-cell code-cell" data-label="Code">SOP</div>
                <div className="table-cell access-cell" data-label="Access">YES</div>
                <div className="table-cell digit-cell" data-label="Digit">3</div>
                <div className="table-cell expiry-cell" data-label="Expiry">+2</div>
                <div className="table-cell action-cell" data-label="Action">
                  <div className="action-button">
                    <img
                      src="https://api.builder.io/api/v1/image/assets/TEMP/7d6cec3d04dd46427dcc06bece07c6af32051a65?placeholderIfAbsent=true"
                      alt="Info"
                      className="action-icon"
                    />
                  </div>
                </div>
              </div>

              <div className="table-row">
                <div className="table-cell document-type-cell" data-label="Document type">Quality Manual</div>
                <div className="table-cell code-cell" data-label="Code">QM</div>
                <div className="table-cell access-cell" data-label="Access">YES</div>
                <div className="table-cell digit-cell" data-label="Digit">3</div>
                <div className="table-cell expiry-cell" data-label="Expiry">+1</div>
                <div className="table-cell action-cell" data-label="Action">
                  <div className="action-button">
                    <img
                      src="https://api.builder.io/api/v1/image/assets/TEMP/7d6cec3d04dd46427dcc06bece07c6af32051a65?placeholderIfAbsent=true"
                      alt="Info"
                      className="action-icon"
                    />
                  </div>
                </div>
              </div>

              <div className="table-row">
                <div className="table-cell document-type-cell" data-label="Document type">Operating Method</div>
                <div className="table-cell code-cell" data-label="Code">OM</div>
                <div className="table-cell access-cell" data-label="Access">YES</div>
                <div className="table-cell digit-cell" data-label="Digit">3</div>
                <div className="table-cell expiry-cell" data-label="Expiry">+1</div>
                <div className="table-cell action-cell" data-label="Action">
                  <div className="action-button">
                    <img
                      src="https://api.builder.io/api/v1/image/assets/TEMP/7d6cec3d04dd46427dcc06bece07c6af32051a65?placeholderIfAbsent=true"
                      alt="Info"
                      className="action-icon"
                    />
                  </div>
                </div>
              </div>

              <div className="table-row empty-row"></div>
            </div>
          </div>
        </div>

        {/* Templates Section */}
        <div className="template-section">
          <div className="section-header">
            <div className="section-title">Documents templates</div>
          </div>

          <div className="template-table">
            {/* Template Table Header */}
            <div className="table-header">
              <div className="header-column type-col">Type</div>
              <div className="header-column name-col">
                <span>Name</span>
                <img
                  src="https://api.builder.io/api/v1/image/assets/TEMP/81eaf423a1ccf1cd4d537251c6fdaf102d51329f?placeholderIfAbsent=true"
                  alt="Sort"
                  className="sort-icon"
                />
              </div>
              <div className="header-column doc-code-col">
                <span>Document code</span>
                <img
                  src="https://api.builder.io/api/v1/image/assets/TEMP/81eaf423a1ccf1cd4d537251c6fdaf102d51329f?placeholderIfAbsent=true"
                  alt="Sort"
                  className="sort-icon"
                />
              </div>
              <div className="header-column template-action-col">Action</div>
            </div>

            {/* Template Table Content */}
            <div className="table-content template-content">
              <div className="table-row">
                <div className="template-type-cell" data-label="Type">
                  <div className="file-type-icon">
                    <div className="file-type-badge">DOCX</div>
                  </div>
                </div>
                <div className="table-cell template-name-cell" data-label="Name">SOP Template</div>
                <div className="table-cell template-code-cell" data-label="Code">CDA</div>
                <div className="table-cell template-action-cell" data-label="Action">
                  <div className="action-button">
                    <img
                      src="https://api.builder.io/api/v1/image/assets/TEMP/7d6cec3d04dd46427dcc06bece07c6af32051a65?placeholderIfAbsent=true"
                      alt="Info"
                      className="action-icon"
                    />
                  </div>
                </div>
              </div>

              <div className="table-row selected-row">
                <div className="template-type-cell" data-label="Type">
                  <div className="file-type-icon">
                    <div className="file-type-badge">DOCX</div>
                  </div>
                </div>
                <div className="table-cell template-name-cell" data-label="Name">SOP-HR Template</div>
                <div className="table-cell template-code-cell" data-label="Code">CDA</div>
                <div className="table-cell template-action-cell" data-label="Action">
                  <div className="action-button">
                    <img
                      src="https://api.builder.io/api/v1/image/assets/TEMP/7d6cec3d04dd46427dcc06bece07c6af32051a65?placeholderIfAbsent=true"
                      alt="Info"
                      className="action-icon"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Form Section */}
        <div className="form-section">
          {/* Filename Row */}
          <div className="form-row">
            <div className="form-label">Filename</div>
            <div className="form-value">SOP-HR-Name-001.docx</div>
          </div>

          {/* Form Fields */}
          <div className="form-fields">
            <div className="form-column">
              <div className="field-label">
                <span className="required">*</span> Name
              </div>
              <div className="form-input focused">
                <div className="input-content">Name...</div>
              </div>
            </div>

            <div className="form-column">
              <div className="field-label">
                <span className="required">*</span> Effective date
              </div>
              <div className="form-input-with-icon">
                <div className="input-content">09/30/2024</div>
                <img
                  src="https://api.builder.io/api/v1/image/assets/TEMP/06bb1e1b0d5919293e75464dd31b03dab27dd4e1?placeholderIfAbsent=true"
                  alt="Calendar"
                  className="input-icon"
                />
              </div>
            </div>

            <div className="form-column">
              <div className="field-label">Activity</div>
              <div className="form-input-with-icon">
                <div className="input-content">Find item...</div>
                <img
                  src="https://api.builder.io/api/v1/image/assets/TEMP/5a894d924b0e79a24fe9f4fe9c7f69ab068177fc?placeholderIfAbsent=true"
                  alt="Search"
                  className="input-icon"
                />
              </div>
            </div>

            <div className="form-column">
              <div className="field-label">Process</div>
              <div className="form-input-with-icon">
                <div className="input-content">Find item...</div>
                <img
                  src="https://api.builder.io/api/v1/image/assets/TEMP/e39e39036e8e123c77054adb86d61f796826f6ba?placeholderIfAbsent=true"
                  alt="Search"
                  className="input-icon"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="footer-section">
        <div className="footer-actions">
          <button className="cancel-button" onClick={onClose}>
            Cancel
          </button>
          <button className="create-button">
            Create
          </button>
        </div>
      </div>
    </div>
  );
}

export default CreateNewFile;
