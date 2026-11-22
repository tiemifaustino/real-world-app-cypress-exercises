class OnboardingPage {
  selectorsList() {
    const selectors = {
      dialogTitle: "[data-test='user-onboarding-dialog-title']",
      bankNameField: "[data-test='bankaccount-bankName-input']",
      routingNumberField: "[data-test='bankaccount-routingNumber-input']",
      accountNumberField: "[data-test='bankaccount-accountNumber-input']",
      submitButton: "[data-test='bankaccount-submit']",
      nextButton: "[data-test='user-onboarding-next']",
    };

    return selectors;
  }

  checkOnboardingModal() {
    cy.get(this.selectorsList().dialogTitle).should('be.visible');
  }

  clickNext() {
    cy.get(this.selectorsList().nextButton).click();
  }

  fillBankAccountForm({ bankName, routingNumber, accountNumber }) {
    cy.get(this.selectorsList().bankNameField).type(bankName);
    cy.get(this.selectorsList().routingNumberField).type(routingNumber);
    cy.get(this.selectorsList().accountNumberField).type(accountNumber);
  }

  submitBankAccount() {
    cy.get(this.selectorsList().submitButton).click();
  }

  createBankAccount({ bankName, routingNumber, accountNumber }) {
    this.checkOnboardingModal();
    this.clickNext();
    this.fillBankAccountForm({ bankName, routingNumber, accountNumber });
    this.submitBankAccount();
    this.clickNext();
  }
}

export default OnboardingPage;
