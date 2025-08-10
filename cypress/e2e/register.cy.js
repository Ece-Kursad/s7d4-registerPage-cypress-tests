import { errorMessages } from "../../src/components/Register"

describe('Register Page', () => {
  describe('Error Messages', () => {
    it('name input throws error for 2 chars', () => {
      //arr
      cy.visit('http://localhost:5179/')
      // act
      cy.get(`[data-cy= "ad-input"]`).type("ec")
      // ass
      cy.contains(errorMessages.ad)
    })
    it('Surname input throws error for 2 chars', () => {
      //arr
      cy.visit('http://localhost:5179/')
      // act
      cy.get(`[data-cy= "soyad-input"]`).type("kü")
      // ass
      cy.contains(errorMessages.soyad)
    })
    it('Email input throws error for ece@wit.', () => {
      //arr
      cy.visit('http://localhost:5179/')
      // act
      cy.get(`[data-cy= "email-input"]`).type("ece@wit.")
      // ass
      cy.contains(errorMessages.email)
    })
    it('Password input throws error for 1234', () => {
      //arr
      cy.visit('http://localhost:5179/')
      // act
      cy.get(`[data-cy= "password-input"]`).type("1234")
      // ass
      cy.contains(errorMessages.password)
    })
    it('button is disabled for unvalidated input ', () => {
      //arr
      cy.visit('http://localhost:5179/')
      // act
      cy.get(`[data-cy= "password-input"]`).type("1234")
      // ass
      cy.get(`[data-cy= "submit-button"]`).should("be.disabled")
    })
  })
  describe('Form inputs validated', () => {
    it('button enabled for validated inputs', () => {
      //arr
      cy.visit('http://localhost:5179/')
      // act
      cy.get(`[data-cy= "ad-input"]`).type("ece")
      cy.get(`[data-cy= "soyad-input"]`).type("kürşad")
      cy.get(`[data-cy= "email-input"]`).type("ece@wit.com.tr")
      cy.get(`[data-cy= "password-input"]`).type("1234Aa!!")
      // ass
      cy.get(`[data-cy= "submit-button"]`).should("be.enabled")
    })
    it('submits form on for validated inputs', () => {
      //arr
      cy.visit('http://localhost:5179/')
      // act
      cy.get(`[data-cy= "ad-input"]`).type("ece")
      cy.get(`[data-cy= "soyad-input"]`).type("kürşad")
      cy.get(`[data-cy= "email-input"]`).type("ece@wit.com.tr")
      cy.get(`[data-cy= "password-input"]`).type("1234Aa!!")
      // ass
      cy.get(`[data-cy= "submit-button"]`).click()
      cy.get(`[data-cy= "response-message"]`).should("be.visible")
    })
  })
})