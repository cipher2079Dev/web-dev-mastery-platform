// This file contains end-to-end tests for the payment flow of the web development mastery platform.

describe('Payment Flow', () => {
    beforeEach(() => {
        // Visit the pricing page before each test
        cy.visit('/pricing');
    });

    it('should display pricing options', () => {
        // Check if pricing options are visible
        cy.get('.pricing-card').should('be.visible');
    });

    it('should allow user to select a pricing plan', () => {
        // Select a pricing plan
        cy.get('.pricing-card').first().click();
        cy.get('.checkout-button').should('be.visible');
    });

    it('should fill out the checkout form', () => {
        // Select a pricing plan and proceed to checkout
        cy.get('.pricing-card').first().click();
        cy.get('.checkout-button').click();

        // Fill out the checkout form
        cy.get('input[name="name"]').type('John Doe');
        cy.get('input[name="email"]').type('john.doe@example.com');
        cy.get('input[name="cardNumber"]').type('4242 4242 4242 4242');
        cy.get('input[name="expiry"]').type('12/25');
        cy.get('input[name="cvc"]').type('123');

        // Submit the form
        cy.get('.submit-button').click();
    });

    it('should show a success message after payment', () => {
        // Select a pricing plan and proceed to checkout
        cy.get('.pricing-card').first().click();
        cy.get('.checkout-button').click();

        // Fill out the checkout form
        cy.get('input[name="name"]').type('John Doe');
        cy.get('input[name="email"]').type('john.doe@example.com');
        cy.get('input[name="cardNumber"]').type('4242 4242 4242 4242');
        cy.get('input[name="expiry"]').type('12/25');
        cy.get('input[name="cvc"]').type('123');

        // Submit the form
        cy.get('.submit-button').click();

        // Check for success message
        cy.get('.success-message').should('contain', 'Payment successful!');
    });
});