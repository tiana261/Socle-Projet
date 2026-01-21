import React from "react";
import styled from "styled-components";

// Styled Components
const PopupContainer = styled.div`
  background-color: rgba(255, 255, 255, 1);
  display: flex;
  max-width: none; /* Remove width constraint */
  flex-direction: column;
  overflow-y: auto;
  overflow-x: hidden;
  align-items: stretch;
  height: 100vh;
  width: 100%;
  position: relative;
`;

const Header = styled.div`
  width: 100%;
  @media (max-width: 991px) {
    max-width: 100%;
  }
`;

const HeaderTitle = styled.div`
  background-color: rgba(255, 255, 255, 1);
  border-color: rgba(0, 0, 0, 0.1);
  border-bottom-width: 1px;
  border-bottom-style: solid;
  display: flex;
  width: 100%;
  align-items: center;
  gap: 8px;
  color: rgba(0, 0, 0, 1);
  justify-content: center;
  flex-wrap: wrap;
  padding: 12px;
  font: 500 18px Inter, -apple-system, Roboto, Helvetica, sans-serif;
  @media (max-width: 991px) {
    max-width: 100%;
  }
`;

const TitleText = styled.div`
  align-self: stretch;
  display: flex;
  min-width: 200px;
  align-items: center;
  gap: 12px;
  justify-content: start;
  flex: 1;
  flex-shrink: 1;
  flex-basis: 0%;
  margin: auto 0;
  @media (max-width: 991px) {
    max-width: 100%;
  }
`;

const CloseIcon = styled.img`
  aspect-ratio: 1;
  object-fit: contain;
  object-position: center;
  width: 20px;
  align-self: stretch;
  flex-shrink: 0;
  margin: auto 0;
  cursor: pointer;
  padding: 3px;
  border-radius: 3px;
  transition: background-color 0.2s ease;

  &:hover {
    background-color: rgba(0, 0, 0, 0.05);
  }

  &:active {
    background-color: rgba(0, 0, 0, 0.1);
  }
`;

const ActionsBar = styled.div`
  background-color: rgba(245, 245, 245, 1);
  border-color: rgba(0, 0, 0, 0.1);
  border-bottom-width: 1px;
  border-bottom-style: solid;
  display: flex;
  width: 100%;
  align-items: start;
  gap: 12px;
  justify-content: space-between;
  flex-wrap: wrap;
  padding: 12px;
  @media (max-width: 991px) {
    gap: 8px;
    justify-content: start;
  }
`;

const ActionButton = styled.div`
  border-radius: 6px;
  background-color: rgba(255, 255, 255, 1);
  display: flex;
  padding-left: 12px;
  align-items: center;
  gap: 8px;
  justify-content: start;
  border: 2px solid rgba(250, 250, 250, 1);
  height: 32px;
  cursor: pointer;

  &:hover {
    background-color: rgba(245, 245, 245, 1);
  }
`;

const DeleteButton = styled(ActionButton)`
  color: rgba(255, 73, 70, 1);
  font: 400 14px Inter, -apple-system, Roboto, Helvetica, sans-serif;
`;

const BlueButton = styled(ActionButton)`
  color: rgba(1, 142, 230, 1);
  font: 400 14px Inter, -apple-system, Roboto, Helvetica, sans-serif;
`;

const ButtonIcon = styled.div`
  align-self: stretch;
  display: flex;
  align-items: center;
  gap: 6px;
  justify-content: start;
  width: 22px;
  margin: auto 0;
  padding: 8px 8px 8px 0;
`;

const ButtonIconImg = styled.img`
  aspect-ratio: 1;
  object-fit: contain;
  object-position: center;
  width: 14px;
  align-self: stretch;
  margin: auto 0;
`;

const WorkflowState = styled.div`
  border-radius: 8px;
  background-color: rgba(255, 255, 255, 1);
  align-self: center;
  display: flex;
  margin-top: 16px;
  width: 100%;
  max-width: 750px;
  align-items: start;
  gap: 8px;
  justify-content: start;
  border: 1px solid rgba(0, 0, 0, 0.1);
  @media (max-width: 991px) {
    max-width: calc(100% - 24px);
    margin-left: 12px;
    margin-right: 12px;
  }
`;

const WorkflowColumn = styled.div`
  z-index: 0;
  display: flex;
  min-width: 240px;
  width: 100%;
  flex-direction: column;
  align-items: stretch;
  justify-content: center;
  flex: 1;
  flex-shrink: 1;
  flex-basis: 0%;
  @media (max-width: 991px) {
    max-width: 100%;
  }
`;

const WorkflowTitle = styled.div`
  border-color: rgba(0, 0, 0, 0.1);
  border-bottom-width: 1px;
  border-bottom-style: solid;
  display: flex;
  width: 100%;
  align-items: center;
  gap: 32px 80px;
  font-family: Inter, -apple-system, Roboto, Helvetica, sans-serif;
  font-weight: 500;
  justify-content: space-between;
  flex-wrap: wrap;
  padding: 8px 0 12px;
  @media (max-width: 991px) {
    max-width: 100%;
  }
`;

const StatusSection = styled.div`
  align-self: stretch;
  display: flex;
  min-width: 200px;
  padding-left: 12px;
  flex-direction: column;
  align-items: stretch;
  justify-content: start;
  width: 300px;
  margin: auto 0;
`;

const StatusTitle = styled.div`
  color: rgba(0, 0, 0, 1);
  font-size: 16px;
`;

const StatusBadge = styled.div`
  border-radius: 3px;
  background-color: rgba(226, 172, 13, 0.2);
  align-self: start;
  display: flex;
  margin-top: 6px;
  align-items: center;
  gap: 8px;
  font-size: 12px;
  color: rgba(226, 172, 13, 1);
  white-space: nowrap;
  text-transform: uppercase;
  justify-content: center;
  padding: 3px 6px;
  @media (max-width: 991px) {
    white-space: initial;
  }
`;

const ActionSection = styled.div`
  align-self: stretch;
  display: flex;
  min-width: 200px;
  padding-right: 12px;
  align-items: start;
  gap: 8px;
  font-size: 15px;
  color: rgba(255, 255, 255, 1);
  justify-content: start;
  margin: auto 0;
`;

const PrimaryButton = styled.div`
  border-radius: 6px;
  background-color: rgba(1, 142, 230, 1);
  display: flex;
  align-items: center;
  gap: 8px;
  justify-content: center;
  width: 140px;
  padding: 6px 12px;
  cursor: pointer;

  &:hover {
    background-color: rgba(1, 122, 196, 1);
  }
`;

const ProgressionContainer = styled.div`
  display: flex;
  margin-top: 12px;
  width: 100%;
  align-items: start;
  gap: 8px;
  justify-content: start;
  flex-wrap: wrap;
  padding: 12px 0;
  @media (max-width: 991px) {
    max-width: 100%;
  }
`;

const ProgressLine = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  flex: 1;
  flex-shrink: 1;
  flex-basis: 0%;
`;

const ProgressState = styled.div`
  border-radius: 100px;
  background-color: rgba(255, 255, 255, 1);
  display: flex;
  width: 28px;
  align-items: center;
  gap: 8px;
  justify-content: start;
  height: 28px;
  padding: 3px;
`;

const ProgressStateImg = styled.img`
  aspect-ratio: 1;
  object-fit: contain;
  object-position: center;
  width: 20px;
  align-self: stretch;
  margin: auto 0;
`;

const ProgressStateInfo = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  font-family: Inter, -apple-system, Roboto, Helvetica, sans-serif;
  font-weight: 400;
  white-space: nowrap;
  justify-content: center;
  padding: 8px 0;
  @media (max-width: 991px) {
    white-space: initial;
  }
`;

const ProgressTitle = styled.div`
  color: rgba(0, 0, 0, 1);
  font-size: 14px;
`;

const ProgressStatus = styled.div`
  color: #000000;
  font-size: 12px;
  margin-top: 6px;
`;

const Footer = styled.div`
  background-color: rgba(255, 255, 255, 1);
  border-color: rgba(0, 0, 0, 0.1);
  border-top-width: 1px;
  border-top-style: solid;
  display: flex;
  margin-top: 20px;
  width: 100%;
  align-items: center;
  gap: 8px;
  font-family: Inter, -apple-system, Roboto, Helvetica, sans-serif;
  justify-content: start;
  flex-wrap: wrap;
  padding: 12px;
  @media (max-width: 991px) {
    max-width: 100%;
  }
`;

const FooterText = styled.div`
  color: #000000;
  font-size: 14px;
  font-weight: 600;
  align-self: stretch;
  width: 400px;
  margin: auto 0;
  @media (max-width: 991px) {
    max-width: 100%;
  }
`;

const FooterActions = styled.div`
  align-self: stretch;
  display: flex;
  min-width: 200px;
  padding-left: 12px;
  align-items: center;
  gap: 12px;
  white-space: nowrap;
  justify-content: end;
  flex: 1;
  flex-shrink: 1;
  flex-basis: 0%;
  margin: auto 0;
  @media (max-width: 991px) {
    white-space: initial;
  }
`;

const CancelButton = styled.div`
  border-radius: 6px;
  background-color: rgba(245, 245, 245, 1);
  align-self: stretch;
  display: flex;
  min-height: 32px;
  align-items: center;
  gap: 8px;
  font-size: 14px;
  color: rgba(1, 142, 230, 1);
  font-weight: 400;
  justify-content: start;
  margin: auto 0;
  padding: 0 12px;
  cursor: pointer;

  &:hover {
    background-color: rgba(230, 230, 230, 1);
  }
`;

const SaveButton = styled.div`
  border-radius: 6px;
  background-color: rgba(1, 142, 230, 1);
  align-self: stretch;
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 15px;
  color: rgba(255, 255, 255, 1);
  font-weight: 500;
  justify-content: center;
  margin: auto 0;
  padding: 6px 12px;
  cursor: pointer;

  &:hover {
    background-color: rgba(1, 122, 196, 1);
  }
`;

const FormContainer = styled.div`
  margin-top: 20px;
  width: 100%;
  font-family: Inter, -apple-system, Roboto, Helvetica, sans-serif;
  @media (max-width: 991px) {
    max-width: 100%;
  }
`;

const FormHeadline = styled.div`
  display: flex;
  width: 100%;
  align-items: center;
  gap: 8px;
  font-size: 16px;
  color: rgba(0, 0, 0, 1);
  font-weight: 500;
  justify-content: start;
  padding: 12px;
  @media (max-width: 991px) {
    max-width: 100%;
  }
`;

const FormCategory = styled.div`
  width: 100%;
  @media (max-width: 991px) {
    max-width: 100%;
  }
`;

const CategoryHeader = styled.div`
  background-color: rgba(245, 245, 245, 1);
  border-color: rgba(0, 0, 0, 0.06);
  border-top-width: 1px;
  border-bottom-width: 1px;
  border-top-style: solid;
  border-bottom-style: solid;
  display: flex;
  width: 100%;
  align-items: start;
  font-size: 14px;
  color: #000000;
  font-weight: 500;
  justify-content: start;
  padding: 0 12px;
  @media (max-width: 991px) {
    max-width: 100%;
  }
`;

const CategoryLabel = styled.div`
  display: flex;
  min-width: 200px;
  width: 100%;
  align-items: center;
  gap: 8px;
  justify-content: start;
  flex: 1;
  flex-shrink: 1;
  flex-basis: 0%;
  padding: 8px 8px 8px 0;
  @media (max-width: 991px) {
    max-width: 100%;
  }
`;

const FormRow = styled.div`
  width: 100%;
  padding: 0 12px 12px;
  @media (max-width: 991px) {
    max-width: 100%;
  }
`;

const FormRowContent = styled.div`
  border-color: rgba(0, 0, 0, 0.06);
  border-bottom-width: 1px;
  border-bottom-style: solid;
  display: flex;
  width: 100%;
  align-items: start;
  font-size: 14px;
  color: #000000;
  justify-content: start;
  flex-wrap: wrap;
  @media (max-width: 991px) {
    max-width: 100%;
  }
`;

const FieldLabel = styled.div`
  display: flex;
  min-width: 200px;
  align-items: center;
  gap: 8px;
  font-weight: 500;
  justify-content: start;
  width: 360px;
  padding: 8px 8px 8px 0;
  @media (max-width: 991px) {
    max-width: 100%;
  }
`;

const FieldValue = styled.div`
  display: flex;
  min-width: 200px;
  align-items: center;
  gap: 8px;
  font-weight: 400;
  white-space: nowrap;
  justify-content: start;
  width: 300px;
  padding: 10px 12px 10px 8px;
  @media (max-width: 991px) {
    white-space: initial;
  }
`;

const FormSection = styled.div`
  display: flex;
  width: 100%;
  padding-top: 12px;
  align-items: start;
  gap: 16px;
  justify-content: start;
  flex-wrap: wrap;

  @media (max-width: 991px) {
    gap: 12px;
  }

  @media (max-width: 768px) {
    flex-direction: column;
    gap: 8px;
  }
`;

const FormColumn = styled.div`
  min-width: 180px;
  font-size: 12px;
  flex-grow: 1;
  flex-shrink: 1;
  padding: 6px 0;
  ${props => props.width && `
    flex-basis: ${props.width === '756px' ? '100%' : 'calc(50% - 8px)'};
    max-width: ${props.width === '756px' ? '100%' : 'calc(50% - 8px)'};
  `}

  @media (max-width: 991px) {
    min-width: 150px;
  }

  @media (max-width: 768px) {
    flex-basis: 100%;
    max-width: 100%;
    min-width: 100%;
  }
`;

const FormFieldLabel = styled.div`
  display: flex;
  width: 100%;
  padding-bottom: 8px;
  align-items: center;
  gap: 8px;
  color: rgba(0, 0, 0, 1);
  font-weight: 600;
  font-size: 12px;
  justify-content: start;
  ${props => props.nowrap && `
    white-space: nowrap;
    @media (max-width: 991px) {
      white-space: initial;
    }
  `}

  @media (max-width: 991px) {
    max-width: 100%;
  }
`;

const FormInput = styled.div`
  border-radius: 4px;
  display: flex;
  width: 100%;
  align-items: center;
  gap: 8px;
  color: #000000;
  font-weight: 400;
  justify-content: start;
  ${props => props.nowrap && `
    white-space: nowrap;
    @media (max-width: 991px) {
      white-space: initial;
    }
  `}
`;

const InputField = styled.div`
  border-radius: 3px;
  align-self: stretch;
  display: flex;
  min-width: 120px;
  min-height: 32px;
  width: 100%;
  padding-left: 10px;
  align-items: center;
  gap: 8px;
  justify-content: start;
  flex: 1;
  flex-shrink: 1;
  flex-basis: 0%;
  margin: auto 0;
  border: 2px solid rgba(164, 205, 234, 1);
  ${props => props.spaceBetween && `justify-content: space-between;`}

  @media (max-width: 991px) {
    min-width: 100px;
  }
`;

const UpdateButton = styled.div`
  border-radius: 6px;
  background-color: rgba(1, 142, 230, 1);
  align-self: stretch;
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 14px;
  color: rgba(255, 255, 255, 1);
  font-weight: 500;
  justify-content: center;
  margin: auto 0;
  padding: 6px 12px;
  cursor: pointer;

  &:hover {
    background-color: rgba(1, 122, 196, 1);
  }
`;

const Tag = styled.div`
  border-radius: 2px;
  background-color: rgba(225, 244, 255, 1);
  align-self: stretch;
  display: flex;
  align-items: center;
  gap: 6px;
  justify-content: center;
  margin: auto 0;
  padding: 3px;
  font-size: 12px;
`;

const DatePicker = styled.img`
  aspect-ratio: 1;
  object-fit: contain;
  object-position: center;
  width: 32px;
  border-radius: 0px 3px 3px 0px;
  align-self: stretch;
  flex-shrink: 0;
  margin: auto 0;
`;

const TagList = styled.div`
  align-self: stretch;
  display: flex;
  min-width: 150px;
  align-items: center;
  gap: 6px;
  justify-content: start;
  flex-wrap: wrap;
  flex: 1;
  flex-shrink: 1;
  flex-basis: 0%;
  margin: auto 0;
  @media (max-width: 991px) {
    min-width: 120px;
  }
`;

const DetailPopDraft = ({ document, onClose }) => {
  const handleCloseClick = () => {
    onClose();
  };

  return (
    <PopupContainer>
      <Header>
        <HeaderTitle>
          <TitleText>
            <div>{document?.name || "SOP-HR Leave Policy"}</div>
          </TitleText>
          <CloseIcon
            src="https://api.builder.io/api/v1/image/assets/TEMP/200913f852e7b55a83e1df2ca350e9ef0303f090?placeholderIfAbsent=true"
            onClick={handleCloseClick}
          />
        </HeaderTitle>
        <ActionsBar>
          <DeleteButton>
            <div>Delete</div>
            <ButtonIcon>
              <ButtonIconImg src="https://api.builder.io/api/v1/image/assets/TEMP/60f50a21c0245ad2f317016b6cb4b98570df820b?placeholderIfAbsent=true" />
            </ButtonIcon>
          </DeleteButton>
          <BlueButton>
            <div>Preview document</div>
            <ButtonIcon>
              <ButtonIconImg src="https://api.builder.io/api/v1/image/assets/TEMP/fb205049ce5f7e01577cb6eae9b1b228c28f50ba?placeholderIfAbsent=true" />
            </ButtonIcon>
          </BlueButton>
          <BlueButton>
            <div>Move file</div>
            <ButtonIcon>
              <ButtonIconImg src="https://api.builder.io/api/v1/image/assets/TEMP/45a8526afc725d0ad721059064d526923468097b?placeholderIfAbsent=true" />
            </ButtonIcon>
          </BlueButton>
          <BlueButton>
            <div>Open document</div>
            <ButtonIcon>
              <ButtonIconImg src="https://api.builder.io/api/v1/image/assets/TEMP/6f3ef247bc942e552b83e9eb8ecd52deb88114f6?placeholderIfAbsent=true" />
            </ButtonIcon>
          </BlueButton>
          <BlueButton>
            <div>Download</div>
            <ButtonIcon>
              <ButtonIconImg src="https://api.builder.io/api/v1/image/assets/TEMP/8e6d9eb2b773f5f790736dd2dd680ee2ac0d0319?placeholderIfAbsent=true" />
            </ButtonIcon>
          </BlueButton>
        </ActionsBar>
      </Header>

      <WorkflowState>
        <WorkflowColumn>
          <WorkflowTitle>
            <StatusSection>
              <StatusTitle>Documents status</StatusTitle>
              <StatusBadge>
                <div>Co-authoring</div>
              </StatusBadge>
            </StatusSection>
            <ActionSection>
              <PrimaryButton>
                <div>Previous step</div>
              </PrimaryButton>
              <PrimaryButton>
                <div>Next step</div>
              </PrimaryButton>
            </ActionSection>
          </WorkflowTitle>
          <ProgressionContainer>
            <ProgressLine>
              <ProgressState>
                <ProgressStateImg src="https://api.builder.io/api/v1/image/assets/TEMP/6987865ccd8481886fdb029bc7d12b10150e7d58?placeholderIfAbsent=true" />
              </ProgressState>
              <ProgressStateInfo>
                <ProgressTitle>Co-authoring</ProgressTitle>
                <ProgressStatus>Pending...</ProgressStatus>
              </ProgressStateInfo>
            </ProgressLine>
            <ProgressLine>
              <ProgressState>
                <ProgressStateImg src="https://api.builder.io/api/v1/image/assets/TEMP/0e3446c6ef857c3448efb385411dab861d531792?placeholderIfAbsent=true" />
              </ProgressState>
              <ProgressStateInfo>
                <ProgressTitle>Writing</ProgressTitle>
                <ProgressStatus>Not defined...</ProgressStatus>
              </ProgressStateInfo>
            </ProgressLine>
            <ProgressLine>
              <ProgressState>
                <ProgressStateImg src="https://api.builder.io/api/v1/image/assets/TEMP/cd7509814281ea6bc178f9457bc09b436e169bb5?placeholderIfAbsent=true" />
              </ProgressState>
              <ProgressStateInfo>
                <ProgressTitle>Review</ProgressTitle>
                <ProgressStatus>Not defined...</ProgressStatus>
              </ProgressStateInfo>
            </ProgressLine>
            <ProgressLine>
              <ProgressState>
                <ProgressStateImg src="https://api.builder.io/api/v1/image/assets/TEMP/bdafaeac7956121330c9f5a57ae386cfc0c0ded4?placeholderIfAbsent=true" />
              </ProgressState>
              <ProgressStateInfo>
                <ProgressTitle>Approval</ProgressTitle>
                <ProgressStatus>Not defined...</ProgressStatus>
              </ProgressStateInfo>
            </ProgressLine>
            <ProgressLine>
              <ProgressState>
                <ProgressStateImg src="https://api.builder.io/api/v1/image/assets/TEMP/08dbe0e3a14f08167bc8d25a2c28dae8c19c208a?placeholderIfAbsent=true" />
              </ProgressState>
              <ProgressStateInfo>
                <ProgressTitle>QA review</ProgressTitle>
                <ProgressStatus>Not defined...</ProgressStatus>
              </ProgressStateInfo>
            </ProgressLine>
          </ProgressionContainer>
        </WorkflowColumn>
      </WorkflowState>

      <Footer>
        <FooterText>
          <span style={{fontWeight: 400, color: "rgba(255,73,70,1)"}}>* </span>
          <span style={{fontWeight: 400}}>
            Important and mandatory fields to fill in to save or submit
          </span>
        </FooterText>
        <FooterActions>
          <CancelButton>
            <div>Cancel</div>
          </CancelButton>
          <SaveButton>
            <div>Save</div>
          </SaveButton>
        </FooterActions>
      </Footer>

      <FormContainer>
        <FormHeadline>
          <div>Document details</div>
        </FormHeadline>

        <FormCategory>
          <CategoryHeader>
            <CategoryLabel>
              <div>General information</div>
            </CategoryLabel>
          </CategoryHeader>
          <FormRow>
            <FormRowContent>
              <FieldLabel>
                <div>Document code</div>
              </FieldLabel>
              <FieldValue nowrap>
                <div>CDA-001</div>
              </FieldValue>
            </FormRowContent>
            <FormRowContent>
              <FieldLabel>
                <div>Version</div>
              </FieldLabel>
              <FieldValue nowrap>
                <div>1.0</div>
              </FieldValue>
            </FormRowContent>

            <FormSection>
              <FormColumn width="756px">
                <FormFieldLabel>
                  <div>Title</div>
                </FormFieldLabel>
                <FormInput>
                  <InputField>
                    <div>Leave Policy</div>
                  </InputField>
                  <UpdateButton>
                    <div>Update the title</div>
                  </UpdateButton>
                </FormInput>
              </FormColumn>

              <FormColumn width="326px">
                <FormFieldLabel>
                  <div>Document Type</div>
                </FormFieldLabel>
                <FormInput nowrap>
                  <InputField>
                    <div>Record</div>
                  </InputField>
                </FormInput>
              </FormColumn>

              <FormColumn width="325px">
                <FormFieldLabel nowrap>
                  <div>Keyword</div>
                </FormFieldLabel>
                <FormInput>
                  <InputField>
                    <div>Record, SOP, HR</div>
                  </InputField>
                </FormInput>
              </FormColumn>

              <FormColumn width="326px">
                <FormFieldLabel nowrap>
                  <div>Process</div>
                </FormFieldLabel>
                <FormInput>
                  <InputField spaceBetween>
                    <Tag>
                      <div>Forum Shah</div>
                    </Tag>
                  </InputField>
                </FormInput>
              </FormColumn>

              <FormColumn width="325px">
                <FormFieldLabel nowrap>
                  <div>Activity</div>
                </FormFieldLabel>
                <FormInput>
                  <InputField spaceBetween>
                    <div>Find item...</div>
                  </InputField>
                </FormInput>
              </FormColumn>

              <FormColumn width="326px">
                <FormFieldLabel>
                  <div>Effective Date</div>
                </FormFieldLabel>
                <FormInput nowrap>
                  <InputField spaceBetween>
                    <Tag>
                      <div>15/09/2024</div>
                    </Tag>
                    <DatePicker src="https://api.builder.io/api/v1/image/assets/TEMP/fcaf45513d27f5d96853a9bd6bf77d239f8d4570?placeholderIfAbsent=true" />
                  </InputField>
                </FormInput>
              </FormColumn>

              <FormColumn width="325px">
                <FormFieldLabel>
                  <div>Expiration Date</div>
                </FormFieldLabel>
                <FormInput nowrap>
                  <InputField spaceBetween>
                    <Tag>
                      <div>MM/DD/YYYY</div>
                    </Tag>
                    <DatePicker src="https://api.builder.io/api/v1/image/assets/TEMP/06bb1e1b0d5919293e75464dd31b03dab27dd4e1?placeholderIfAbsent=true" />
                  </InputField>
                </FormInput>
              </FormColumn>

              <FormColumn width="326px">
                <FormFieldLabel>
                  <div><span style={{color: "rgba(255,73,70,1)"}}>*</span> Writer</div>
                </FormFieldLabel>
                <FormInput>
                  <InputField spaceBetween>
                    <Tag>
                      <div>Forum Shah</div>
                    </Tag>
                    <DatePicker src="https://api.builder.io/api/v1/image/assets/TEMP/5a894d924b0e79a24fe9f4fe9c7f69ab068177fc?placeholderIfAbsent=true" />
                  </InputField>
                </FormInput>
              </FormColumn>

              <FormColumn width="325px">
                <FormFieldLabel nowrap>
                  <div>Reviewer</div>
                </FormFieldLabel>
                <FormInput>
                  <InputField spaceBetween>
                    <div>Find item...</div>
                    <DatePicker src="https://api.builder.io/api/v1/image/assets/TEMP/e39e39036e8e123c77054adb86d61f796826f6ba?placeholderIfAbsent=true" />
                  </InputField>
                </FormInput>
              </FormColumn>

              <FormColumn width="326px">
                <FormFieldLabel nowrap>
                  <div>Approver</div>
                </FormFieldLabel>
                <FormInput>
                  <InputField spaceBetween>
                    <Tag>
                      <div>...</div>
                    </Tag>
                  </InputField>
                </FormInput>
              </FormColumn>

              <FormColumn width="325px">
                <FormFieldLabel>
                  <div><span style={{color: "rgba(255,73,70,1)"}}>*</span> QA Reviewer</div>
                </FormFieldLabel>
                <FormInput>
                  <InputField spaceBetween>
                    <Tag>
                      <div>Forum Shah</div>
                    </Tag>
                    <DatePicker src="https://api.builder.io/api/v1/image/assets/TEMP/e39e39036e8e123c77054adb86d61f796826f6ba?placeholderIfAbsent=true" />
                  </InputField>
                </FormInput>
              </FormColumn>

              <FormColumn width="756px">
                <FormFieldLabel>
                  <div>Add more collaborators</div>
                </FormFieldLabel>
                <FormInput nowrap>
                  <InputField spaceBetween>
                    <TagList>
                      <Tag><div>Collab.01</div></Tag>
                      <Tag><div>Collab.02</div></Tag>
                      <Tag><div>Collab.03</div></Tag>
                      <Tag><div>Collab.04</div></Tag>
                    </TagList>
                    <DatePicker src="https://api.builder.io/api/v1/image/assets/TEMP/e39e39036e8e123c77054adb86d61f796826f6ba?placeholderIfAbsent=true" />
                  </InputField>
                </FormInput>
              </FormColumn>

              <FormColumn width="326px">
                <FormFieldLabel>
                  <div>Related Documents</div>
                </FormFieldLabel>
                <FormInput>
                  <InputField spaceBetween>
                    <div>Find item...</div>
                    <DatePicker src="https://api.builder.io/api/v1/image/assets/TEMP/5a894d924b0e79a24fe9f4fe9c7f69ab068177fc?placeholderIfAbsent=true" />
                  </InputField>
                </FormInput>
              </FormColumn>

              <FormColumn width="325px">
                <FormFieldLabel nowrap>
                  <div>Description</div>
                </FormFieldLabel>
                <FormInput>
                  <InputField>
                    <div>Type your description here...</div>
                  </InputField>
                </FormInput>
              </FormColumn>
            </FormSection>
          </FormRow>
        </FormCategory>

        <FormCategory>
          <CategoryHeader>
            <CategoryLabel>
              <div>QA information</div>
            </CategoryLabel>
          </CategoryHeader>
          <FormRow>
            <FormRowContent>
              <FieldLabel>
                <div>Writing at</div>
              </FieldLabel>
              <FieldValue nowrap>
                <div>14/09/2024</div>
              </FieldValue>
            </FormRowContent>
            <FormRowContent>
              <FieldLabel>
                <div>Review Validation at</div>
              </FieldLabel>
              <FieldValue nowrap>
                <div>...</div>
              </FieldValue>
            </FormRowContent>
            <FormRowContent>
              <FieldLabel>
                <div>Approval at</div>
              </FieldLabel>
              <FieldValue nowrap>
                <div>...</div>
              </FieldValue>
            </FormRowContent>
            <FormRowContent>
              <FieldLabel>
                <div>Quality Controlled at</div>
              </FieldLabel>
              <FieldValue nowrap>
                <div>...</div>
              </FieldValue>
            </FormRowContent>
            <div style={{display: "flex", minHeight: "12px", width: "100%", paddingTop: "16px", gap: "24px"}} />
          </FormRow>
        </FormCategory>
      </FormContainer>
    </PopupContainer>
  );
};

export default DetailPopDraft;
