
## Test Cases Implemented

### Test Case 1: Game Search
- Search for "Tennis World Tour"
- Verify search results page
- Validate game name, author, and genre
- Navigate to game details
- Verify information consistency
- Test browser back navigation

### Test Case 2: Game Price
- Search for game
- Verify price consistency across pages
- Test purchase flow
- Verify price calculations with support additions

## Best Practices Implemented

✅ Page Object Model pattern for maintainability
✅ BDD with Cucumber for clear test scenarios
✅ Allure reporting for comprehensive test reports
✅ Proper wait strategies and element handling
✅ Reusable methods in base page class
✅ Clear separation of concerns
✅ Async/await for modern JavaScript
✅ Screenshot on failure

## Notes

- Tests are configured to run on Chrome browser
- Allure results are stored in `allure-results/` directory
- Test execution timeout is set to 60 seconds per step
- Browser window is maximized before test execution

## How to run test 
- run : npm install -> pre requiste
- run : npm test

### Generate Allure report:

- npm run allure:generate
- npm run allure:open



