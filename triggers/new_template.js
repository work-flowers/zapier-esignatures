const perform = async (z, bundle) => {
  const options = {
    url: 'https://esignatures.com/api/templates',
    method: 'GET',
    headers: {
      Accept: 'application/json',
    },
    params: {},
    removeMissingValuesFrom: {
      body: false,
      params: false,
    },
  };

  return z.request(options).then((response) => {
    const results = response.json;
    return results.data.map((template) => ({
      ...template,
      id: template.template_id,
      title: template.title,
    }));
  });
};

module.exports = {
  operation: { perform: perform },
  display: {
    description: 'Triggers when a new template is created',
    hidden: true,
    label: 'New Template',
  },
  key: 'new_template',
  noun: 'Template',
};
