Feature: Game Price
  As a user
  I want to verify game pricing information
  So that I can ensure pricing is consistent across pages

  Background:
    Given I am on the itch.io homepage

  Scenario: Verify Tennis World Tour game price consistency
    When I type "Tennis World Tour" in the search field
    And I click the search button
    Then the 1st game name matches the search query
    When I open the 1st game from the search results
    Then the price on the Game page matches the price from the Search Results page
    When I click the Buy Now button
    Then the purchase form is displayed
    And the notification contains the game price matching previous pages
    And the same price is inserted in the text field
    When I click Add $5.00 button to support the developer
    Then the price in the text field is increased correspondingly

