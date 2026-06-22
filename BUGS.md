Root Cause



The mock data configuration for the /companies endpoint contains two separate entries manually assigned "id": 4, violating the uniqueness constraint expected of any REST resource identifier.

Product bug vs test bug



This is a product bug. The test is doing exactly what it should — fetching the list and validating the response shape. The defect lives in the data layer of the API itself, which is returning non-unique identifiers. No test change can fix this; the source data must be corrected.



JIRA BUG REPORT

Summary: GET /companies returns duplicate id: 4 — two company records share the same identifier

Environment: https://fake-json-api.mock.beeceptor.com

Steps to reproduce:



Send GET https://fake-json-api.mock.beeceptor.com/companies

Parse the JSON response array

Extract all id values from each object

Observe that id: 4 appears at two different array positions



Expected result:



Every company object in the response has a unique id. No two records share the same identifier.

Actual result:



Two separate company objects both contain "id": 4. The array returns 11 objects but only 10 unique ids.

Severity: High

Justification: Duplicate ids corrupt any operation that depends on id uniqueness — including GET /companies/4 (ambiguous which record to return), PUT /companies/4 (unclear which record to update), and DELETE /companies/4 (risk of deleting wrong record or both). Any client caching by id will silently overwrite one record with another. This is not a cosmetic issue — it undermines the integrity of the entire resource.

