const authentication = require('./authentication');
const newTemplateTrigger = require('./triggers/new_template.js');
const createContractCreate = require('./creates/create_contract.js');

module.exports = {
  version: require('./package.json').version,
  platformVersion: require('zapier-platform-core').version,
  authentication: authentication,
  requestTemplate: {
    params: { token: '{{bundle.authData.api_key}}' },
    headers: {},
  },
  triggers: { [newTemplateTrigger.key]: newTemplateTrigger },
  creates: { [createContractCreate.key]: createContractCreate },
};
