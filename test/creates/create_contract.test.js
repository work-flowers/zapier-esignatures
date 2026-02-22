const zapier = require('zapier-platform-core');

// Use this to make test calls into your app:
const App = require('../../index');
const appTester = zapier.createAppTester(App);
// read the `.env` file into the environment, if available
zapier.tools.env.inject();

describe('creates.create_contract', () => {
  it('should create a contract', async () => {
    const bundle = {
      authData: { api_key: process.env.API_KEY },
      inputData: {
        template_id: '6eaa0583-2cde-42d2-bf3e-2fe9b0808f3e',
        title: 'Test Contract from Zapier CLI',
        signers__name: ['Jane Doe'],
        signers__email: ['jane@example.com'],
        signers__signing_order: [1],
        placeholder_field_name: 'contract-body',
        markdown: '## Test Agreement\n\nThis is a test contract.',
        save_as_draft: 'yes',
        test: 'yes',
      },
    };

    const result = await appTester(
      App.creates['create_contract'].operation.perform,
      bundle,
    );
    expect(result).toBeDefined();
    expect(result.data).toBeDefined();
    expect(result.data.contract).toBeDefined();
    expect(result.data.contract.title).toBe('Test Contract from Zapier CLI');
  });
});
