import LoginPage from '../pages/loginPage';
import HomePage from '../pages/homePage';
import TransactionPage from '../pages/transactionPage';
import userData from '../fixtures/userData.json';
import bankData from '../fixtures/bankData.json';
import SignUpPage from '../pages/signUpPage';
import OnboardingPage from '../pages/onboardingPage';
import TransactionHistoryPage from '../pages/transactionHistoryPage';

const loginPage = new LoginPage();
const homePage = new HomePage();
const transactionPage = new TransactionPage();
const signUpPage = new SignUpPage();
const onboardingPage = new OnboardingPage();
const transactionHistoryPage = new TransactionHistoryPage();

const { userSuccess } = userData;
const { newBankData07, newBankData09 } = bankData;

describe('CT-06 Enviar dinheiro com saldo suficiente', () => {
  beforeEach(() => {
    loginPage.accessLoginPage();
    loginPage.loginWithUser(userSuccess.username, userSuccess.password);
  });

  afterEach(() => {
    cy.request('POST', 'http://localhost:3001/testData/seed');
  });

  it('Deve enviar dinheiro com sucesso', () => {
    homePage.checkHomePage();
    homePage.getBalance().then((balanceBefore) => {
      transactionPage.clickNewButton();
      transactionPage.checkTransactionPage();
      transactionPage.clickFirstUser();
      transactionPage.sendMoney(1, 'Teste');
      transactionPage.verifySuccessfulSubmission(1, 'Teste');
      homePage.checkBalance(Number((balanceBefore - 1).toFixed(2)));
    });
  });
});

describe('CT-07 Enviar dinheiro com saldo insuficiente', () => {
  beforeEach(() => {
    signUpPage.accessSignUpPage();
    signUpPage.fillForm('Test CT-07', 'LastNameCT-07', 'usernamect07');
    signUpPage.fillPassword(userSuccess.password, userSuccess.password);
    signUpPage.checkSignUpSuccessful();
    loginPage.loginWithUser('usernamect07', userSuccess.password);
    onboardingPage.createBankAccount(newBankData07);
  });

  afterEach(() => {
    cy.request('POST', 'http://localhost:3001/testData/seed');
  });

  it('Deve exibir mensagem de erro ao enviar dinheiro sem saldo suficiente', () => {
    homePage.checkHomePage();
    homePage.getBalance().then((balanceBefore) => {
      expect(balanceBefore).to.equal(0);

      transactionPage.clickNewButton();
      transactionPage.checkTransactionPage();
      transactionPage.clickFirstUser();
      transactionPage.sendMoney(1, 'Teste');
      transactionPage.verifyInsufficientBalanceError();
      transactionPage.verifyTransactionNotSubmitted();
    });
  });
});

describe('CT-08 - Visualizar histórico de transações com sucesso', () => {
  beforeEach(() => {
    loginPage.accessLoginPage();
    loginPage.loginWithUser(userSuccess.username, userSuccess.password);
  });

  it('Deve exibir o histórico de transações de um usuário corretamente', () => {
    homePage.checkHomePage();
    transactionHistoryPage.checkTabs();
    transactionHistoryPage.accessPersonalTab();
    transactionHistoryPage.checkPersonalTab();
    transactionHistoryPage.checkTransactionList();
    transactionHistoryPage.checkTransactionItem();
    transactionHistoryPage.checkUserParticipation(
      userSuccess.firstName,
      userSuccess.lastName
    );
    transactionHistoryPage.scrollTransactionList();
    transactionHistoryPage.checkTransactionItem();
  });
});

describe('CT-09 Tentar visualizar o histórico de transações sem transações anteriores', () => {
  beforeEach(() => {
    signUpPage.accessSignUpPage();
    signUpPage.fillForm('Test CT-09', 'LastNameCT-09', 'usernamect09');
    signUpPage.fillPassword(userSuccess.password, userSuccess.password);
    signUpPage.checkSignUpSuccessful();
    loginPage.loginWithUser('usernamect09', userSuccess.password);
    onboardingPage.createBankAccount(newBankData09);
  });

  afterEach(() => {
    cy.request('POST', 'http://localhost:3001/testData/seed');
  });

  it('Deve exibir uma mensagem indicando que o usuário não possui transações anteriores', () => {
    homePage.checkHomePage();
    transactionHistoryPage.checkTabs();
    transactionHistoryPage.accessPersonalTab();
    transactionHistoryPage.checkPersonalTab();
    transactionHistoryPage.checkEmptyTransactionList();
  });
});
