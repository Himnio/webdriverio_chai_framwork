Feature: Game Search
  As a user
  I want to search for games on itch.io
  So that I can find specific games and view their details

  Background:
    Given I am on the itch.io homepage

  Scenario: Search for Tennis World Tour game and verify details
    When I type "Tennis World Tour" in the search field
    And I click the search button
    Then the Search Results page is displayed
    And the header contains the search query "Tennis World Tour"
    And the 1st game name matches the search query
    And the 1st game author is "Plug In Digital"
    And the 1st game genre is "Sports"
    When I open the 1st game from the search results
    Then the Game page is displayed
    When I expand the More Information section
    Then the author and genre match the Search Results page
    When I return to the previous page using browser navigation
    Then the Search Results page is displayed
    And the first game matches the game from the initial search

