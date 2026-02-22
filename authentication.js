const test = async (z) => {
  const response = await z.request('https://esignatures.com/api/templates');
  return response.json;
};

module.exports = {
  type: 'custom',
  test: test,
  fields: [
    {
      computed: false,
      key: 'api_key',
      required: true,
      label: 'API Token',
      type: 'password',
    },
  ],
  customConfig: {},
};
