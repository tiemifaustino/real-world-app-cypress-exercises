import LoginPage from '../pages/loginPage';
import HomePage from '../pages/homePage';
import TransactionPage from '../pages/transactionPage';
import userData from '../fixtures/userData.json';
import bankData from '../fixtures/bankData.json';
import SignUpPage from '../pages/signUpPage';
import OnboardingPage from '../pages/onboardingPage';

const loginPage = new LoginPage();
const homePage = new HomePage();
const transactionPage = new TransactionPage();
const signUpPage = new SignUpPage();
const onboardingPage = new OnboardingPage();

const { userSuccess } = userData;
const { newBankData } = bankData;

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
    onboardingPage.createBankAccount(newBankData);
  });

  afterEach(() => {
    cy.request('POST', 'http://localhost:3001/testData/seed');
  });

  it.only('Deve exibir mensagem de erro ao enviar dinheiro sem saldo suficiente', () => {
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
