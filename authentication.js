const test = async (z, bundle) => {
  const options = {
    url: `https://esignatures.com/api/templates?token=${bundle.authData.api_key}`,
    method: 'GET',
    headers: {},
    params: {},
    removeMissingValuesFrom: {
      body: false,
      params: false,
    },
  };

  return z.request(options).then((response) => {
    const results = response.json;

    // You can do any parsing you need for results here before returning them

    return results;
  });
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
