class TransactionHistoryPage {
  selectorsList() {
    const selectors = {
      everyoneTab: "[data-test='nav-public-tab']",
      friendsTab: "[data-test='nav-contacts-tab']",
      mineTab: "[data-test='nav-personal-tab']",
      transactionSender: "[data-test^='transaction-sender-']",
      transactionReceiver: "[data-test^='transaction-receiver-']",
      transactionAction: "[data-test^='transaction-action-']",
      transactionAmount: "[data-test^='transaction-amount-']",
      transactionItem: "[data-test^='transaction-item-']",
      descriptions: '.css-k5128g-MuiTypography-root',
      transactionList: "[data-test='transaction-list']",
      transactionListGrid: '.ReactVirtualized__Grid',
      transactionEmptyList: "[data-test='empty-list-header']",
      emptyCreateTransactionButton:
        "[data-test='transaction-list-empty-create-transaction-button']",
    };

    return selectors;
  }

  accessPersonalTab() {
    cy.get(this.selectorsList().mineTab).click();
    cy.get(this.selectorsList().mineTab).should('have.class', 'Mui-selected');
  }

  checkPersonalTab() {
    cy.location('pathname').should('equal', '/personal');
  }

  checkTabs() {
    cy.get(this.selectorsList().everyoneTab)
      .should('be.visible')
      .and('contain', 'Everyone');
    cy.get(this.selectorsList().friendsTab)
      .should('be.visible')
      .and('contain', 'Friends');
    cy.get(this.selectorsList().mineTab)
      .should('be.visible')
      .and('contain', 'Mine');
  }

  checkTransactionList() {
    cy.get(this.selectorsList().transactionList).should('be.visible');
    cy.get(this.selectorsList().transactionItem).should(
      'have.length.greaterThan',
      0
    );
  }

  scrollTransactionList() {
    cy.get(this.selectorsList().transactionListGrid).scrollTo('bottom', {
      ensureScrollable: false,
    });
    cy.get(this.selectorsList().transactionItem).should(
      'have.length.greaterThan',
      0
    );
  }

  checkTransactionItem() {
    cy.get(this.selectorsList().transactionItem).each(($item) => {
      cy.wrap($item).within(() => {
        cy.get(this.selectorsList().transactionSender).should('not.be.empty');
        cy.get(this.selectorsList().transactionAction).should('exist');
        cy.get(this.selectorsList().transactionReceiver).should('not.be.empty');
        cy.get(this.selectorsList().descriptions).eq(0).should('not.be.empty');
        cy.get(this.selectorsList().transactionAmount).should('contain', '$');
      });
    });
  }

  checkUserParticipation(firstName, lastName) {
    const nome = `${firstName} ${lastName}`;

    cy.get(this.selectorsList().transactionItem).each(($item) => {
      const sender = $item.find(this.selectorsList().transactionSender).text();
      const receiver = $item
        .find(this.selectorsList().transactionReceiver)
        .text();

      expect([sender, receiver].join(' ')).to.contain(nome);
    });
  }

  checkEmptyTransactionList() {
    cy.get(this.selectorsList().transactionItem).should('not.exist');
    cy.get(this.selectorsList().transactionEmptyList)
      .should('be.visible')
      .and('contain', 'No Transactions');
    cy.get(this.selectorsList().emptyCreateTransactionButton)
      .should('be.visible')
      .and('contain', 'Create A Transaction');
  }
}

export default TransactionHistoryPage;
