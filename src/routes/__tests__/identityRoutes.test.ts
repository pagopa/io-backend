import * as express from "express";
import * as t from "io-ts";
import * as request from "supertest";

import { mockedUser } from "../../__mocks__/user_mock";
import { APIClient } from "../../clients/api";
import FunctionsAppService from "../../services/functionAppService";
import { registerIdentityRoutes } from "../identityRoutes";

const preferences = {
  is_email_enabled: true,
  is_inbox_enabled: true,
  is_webhook_enabled: false,
  settings_version: 0
};

const mockGetServicePreferences = jest.fn();
const mockUpsertServicePreferences = jest.fn();
const mockClient: Partial<ReturnType<APIClient>> = {
  getServicePreferences: mockGetServicePreferences,
  upsertServicePreferences: mockUpsertServicePreferences
};

const authenticate: express.RequestHandler = (req, _res, next) => {
  req.user = mockedUser;
  next();
};

const app = express();
app.use(express.json());
type RouteArgs = Parameters<typeof registerIdentityRoutes>;
registerIdentityRoutes(
  app,
  authenticate,
  {} as RouteArgs[2],
  new FunctionsAppService({ getClient: () => mockClient as ReturnType<APIClient> }),
  {} as RouteArgs[4],
  {} as RouteArgs[5],
  {} as RouteArgs[6]
);

const validIds = [
  "5a563817fcc896087002ea46c49a",
  "01ARZ3NDEKTSV4RRFFQ69G5FAV",
  "service_v1.a+b"
];

describe.each(["get", "post"] as const)("%s service preferences", (method) => {
  const isPost = method === "post";
  const downstream = isPost ? mockUpsertServicePreferences : mockGetServicePreferences;
  const other = isPost ? mockGetServicePreferences : mockUpsertServicePreferences;
  const send = (id: string) => {
    const req = request(app)[method](`/api/identity/v1/services/${id}/preferences`);
    return isPost ? req.send(preferences) : req;
  };

  beforeEach(() => {
    jest.resetAllMocks();
    downstream.mockResolvedValue(t.success({ status: 200, value: preferences }));
  });

  it.each(validIds)("forwards service ID %s unchanged", async (serviceId) => {
    await send(serviceId).expect(200, preferences);

    expect(downstream).toHaveBeenCalledTimes(1);
    expect(downstream).toHaveBeenCalledWith({
      fiscal_code: mockedUser.fiscal_code,
      service_id: serviceId,
      ...(isPost ? { body: preferences } : {})
    });
    expect(other).not.toHaveBeenCalled();
  });

  it("rejects an invalid service ID without forwarding", async () => {
    await send("service..v1").expect(400);

    expect(mockGetServicePreferences).not.toHaveBeenCalled();
    expect(mockUpsertServicePreferences).not.toHaveBeenCalled();
  });
});
