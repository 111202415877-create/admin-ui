describe("User login", () => {
  beforeEach(() => {
    cy.clearLocalStorage();
    cy.clearCookies();
  });

  it("should allow user to log in with valid credentials", () => {
    cy.viewport(375, 812);

    cy.visit("http://localhost:5173/");
    cy.url().should("include", "/login");

    cy.get("input#email")
      .should("be.visible")
      .should("have.attr", "placeholder", "hello@example.com")
      .clear()
      .type("hello@example.com")
      .should("have.value", "hello@example.com");

    cy.get("input#password")
      .should("be.visible")
      .invoke("attr", "placeholder")
      .should("not.be.empty");

    cy.get("input#password")
      .clear()
      .type("123456")
      .should("have.value", "123456");

    cy.get("button").contains("Login").click();

    cy.url({ timeout: 10000 }).should("not.include", "/login");
    cy.get("nav", { timeout: 10000 }).should("exist");
    cy.get("header").should("exist");

    cy.wait(5000);
  });

  it("should not allow user to log in with invalid credentials", () => {
    cy.viewport(550, 750);

    cy.visit("http://localhost:5173/");
    cy.url().should("include", "/login");

    cy.get("input#email")
      .should("be.visible")
      .should("have.attr", "placeholder", "hello@example.com")
      .clear()
      .type("hello@example.com")
      .should("have.value", "hello@example.com");

    cy.get("input#password")
      .should("be.visible")
      .invoke("attr", "placeholder")
      .should("not.be.empty");

    cy.get("input#password")
      .clear()
      .type("123")
      .should("have.value", "123");

    cy.get("button").contains("Login").click();

    cy.get("div", { timeout: 10000 }).contains("Wrong Password");
  });
});