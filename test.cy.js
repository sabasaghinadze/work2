describe("Account Management Tests", () => {
  const user = {
    username: "საბსონა",
    password: "საბამაგარი",
    firstName: "პეჩო",
    lastName: "იუბილეინი",
  };

  beforeEach(() => {
    cy.login(user.username, user.password);
  });

  it("Edit Account Details and Verify Changes", () => {
    // 1. გადასვლა Edit გვერდზე
    cy.get(".side_account_list").contains("Edit account details").click();

    // 2. მონაცემების შეცვლა
    cy.get("#AccountFrm_firstname").clear().type(user.firstName);
    cy.get("#AccountFrm_lastname").clear().type(user.lastName);

    // 3. შენახვა
    cy.get('button[title="Continue"]').click();

    // 4. შემოწმება, რომ წარმატებით დასრულდა
    cy.get(".alert-success").should(
      "contain",
      "Success: Your account has been successfully updated.",
    );

    // 5. დამატებითი გადამოწმება
    cy.get(".side_account_list").contains("Edit account details").click();
    cy.get("#AccountFrm_firstname").should("have.value", user.firstName);
  });

  it("Change Password", () => {
    cy.get(".side_account_list").contains("Change password").click();

    cy.get("#PasswordFrm_current_password").type(user.password);
    cy.get("#PasswordFrm_password").type("NewSecurePass123!");
    cy.get("#PasswordFrm_confirm").type("NewSecurePass123!");

    cy.get('button[title="Continue"]').click();

    cy.get(".alert-success").should(
      "contain",
      "Success: Your password has been successfully updated.",
    );
  });

  it("Manage Address Book - Add New Address", () => {
    cy.get(".side_account_list").contains("Manage Address Book").click();
    cy.get('button[title="New Address"]').click();

    // ფორმის შევსება
    cy.get("#AddressFrm_firstname").type("John");
    cy.get("#AddressFrm_lastname").type("Doe");
    cy.get("#AddressFrm_address_1").type("Chavchavadze Ave 1");
    cy.get("#AddressFrm_city").type("Tbilisi");
    cy.get("#AddressFrm_zone_id").select("Greater London"); // აირჩიე შესაბამისი რეგიონი
    cy.get("#AddressFrm_postcode").type("0179");
    cy.get("#AddressFrm_country_id").select("United Kingdom");

    cy.get('button[title="Continue"]').click();

    cy.get(".alert-success").should(
      "contain",
      "Your address has been successfully inserted",
    );
  });
});
