import { ResponseSuccessJson } from "@pagopa/ts-commons/lib/responses";

import mockReq from "../../__mocks__/request";
import mockRes from "../../__mocks__/response";
import NewMessagesService from "../../services/newMessagesService";
import CommunicationController from "../communicationController";
import { mockedUser } from "../../__mocks__/user_mock";
import { ResponseSuccessOctet } from "../../utils/responses";
import { MessageStatusChange } from "../../../generated/communication/MessageStatusChange";
import { Change_typeEnum as Reading_Change_typeEnum } from "../../../generated/communication/MessageStatusReadingChange";
import { base64File } from "../../__mocks__/pn";
import {
  lollipopParams,
  lollipopRequiredHeaders,
  mockLollipopApiClient
} from "../../__mocks__/lollipop";
import * as TE from "fp-ts/TaskEither";
import * as E from "fp-ts/Either";
import * as thirdPartyServiceClient from "../../clients/third-party-service-client";
import * as lollipopUtils from "../../utils/lollipop";
import { aThirdPartyPrecondition } from "../../__mocks__/third-party";
import { Ulid } from "@pagopa/ts-commons/lib/strings";
import { aRemoteContentConfigurationWithBothEnv } from "../../__mocks__/remote-configuration";

const dummyExtractLollipopLocalsFromLollipopHeaders = jest.spyOn(
  lollipopUtils,
  "extractLollipopLocalsFromLollipopHeaders"
);
dummyExtractLollipopLocalsFromLollipopHeaders.mockReturnValue(
  TE.of(lollipopParams)
);
const dummyCheckIfLollipopIsEnabled = jest.spyOn(
  lollipopUtils,
  "checkIfLollipopIsEnabled"
);
dummyCheckIfLollipopIsEnabled.mockReturnValue(TE.of(false));

const anId: string = "string-id";
const aValidMessageId = "01C3GDA0GB7GAFX6CCZ3FK3Z5Q" as Ulid;

const proxyMessagesResponse = {
  items: [
    {
      id: "01C3GDA0GB7GAFX6CCZ3FK3Z5Q",
      sender_service_id: "5a563817fcc896087002ea46c49a"
    },
    {
      id: "01C3XE80E6X8PHY0NM8S8SDS1E",
      sender_service_id: "5a563817fcc896087002ea46c49a"
    }
  ],
  page_size: 2
};
const proxyMessageResponse = {
  content: {
    markdown:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Proin eget fringilla neque, laoreet volutpat elit. Nunc leo nisi, dignissim eget lobortis non, faucibus in augue.",
    subject: "Lorem ipsum"
  },
  created_at: new Date(),
  id: "01C3XE80E6X8PHY0NM8S8SDS1E",
  sender_service_id: "5a563817fcc896087002ea46c49a"
};

const aConfigurationId = "01HMRBX080WA6SGYBQP1A7FSKH" as Ulid;
const aThirdPartyMessageDetail = {
  details: { aDetail: "detail" },
  configuration_id: aConfigurationId
};

const proxyThirdPartyMessageResponse = {
  ...proxyMessageResponse,
  content: {
    ...proxyMessageResponse.content,
    third_party_data: aThirdPartyMessageDetail
  }
};

const mockedDefaultParameters = {
  pageSize: undefined,
  enrichResultData: undefined,
  maximumId: undefined,
  minimumId: undefined
};

const badRequestErrorResponse = {
  detail: expect.any(String),
  status: 400,
  title: expect.any(String),
  type: undefined
};

const mockFnAppGetMessage = jest.fn();
const mockFnAppGetMessagesByUser = jest.fn();
const mockFnAppUpsertMessageStatus = jest.fn();
const mockGetThirdPartyMessage = jest.fn();
const mockGetThirdPartyAttachment = jest.fn();
const mockGetThirdPartyPrecondition = jest.fn();
const mockGetThirdPartyMessageFnApp = jest.fn();
const mockgetRCConfiguration = jest.fn();

mockgetRCConfiguration.mockReturnValue(
  TE.of(aRemoteContentConfigurationWithBothEnv)
);

const newMessageService = {
  getMessage: mockFnAppGetMessage,
  getMessagesByUser: mockFnAppGetMessagesByUser,
  upsertMessageStatus: mockFnAppUpsertMessageStatus,
  getThirdPartyMessage: mockGetThirdPartyMessage,
  getThirdPartyAttachment: mockGetThirdPartyAttachment,
  getThirdPartyMessagePrecondition: mockGetThirdPartyPrecondition,
  getThirdPartyMessageFnApp: mockGetThirdPartyMessageFnApp,
  getRCConfiguration: mockgetRCConfiguration
} as any as NewMessagesService;

describe("CommunicationController#getMessagesByUser", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("calls the getMessagesByUser on the CommunicationController with user only", async () => {
    const req = mockReq();

    mockFnAppGetMessagesByUser.mockReturnValue(
      Promise.resolve(ResponseSuccessJson(proxyMessagesResponse))
    );

    req.user = mockedUser;

    const controller = new CommunicationController(
      newMessageService,
      mockLollipopApiClient
    );

    const response = await controller.getMessagesByUser(req);

    expect(mockFnAppGetMessagesByUser).toHaveBeenCalledWith(
      mockedUser,
      mockedDefaultParameters
    );
    expect(response).toEqual({
      apply: expect.any(Function),
      kind: "IResponseSuccessJson",
      value: proxyMessagesResponse
    });
  });

  it("calls the getMessagesByUser on the CommunicationController with user and partial pagination parameters", async () => {
    const req = mockReq();

    mockFnAppGetMessagesByUser.mockReturnValue(
      Promise.resolve(ResponseSuccessJson(proxyMessagesResponse))
    );

    req.user = mockedUser;

    const pageSize = 2;
    const enrichResultData = false;
    const maximumId = undefined;
    const minimumId = undefined;

    // query params should be strings
    req.query = {
      page_size: `${pageSize}`,
      enrich_result_data: `${enrichResultData}`
    };

    const mockedParameters = {
      pageSize: pageSize,
      enrichResultData: enrichResultData,
      maximumId: maximumId,
      minimumId: minimumId
    };

    const controller = new CommunicationController(
      newMessageService,
      mockLollipopApiClient
    );

    const response = await controller.getMessagesByUser(req);

    expect(mockFnAppGetMessagesByUser).toHaveBeenCalledWith(
      mockedUser,
      mockedParameters
    );
    expect(response).toEqual({
      apply: expect.any(Function),
      kind: "IResponseSuccessJson",
      value: proxyMessagesResponse
    });
  });

  it("calls the getMessagesByUser on the CommunicationController with user and all pagination parameters", async () => {
    const req = mockReq();

    mockFnAppGetMessagesByUser.mockReturnValue(
      Promise.resolve(ResponseSuccessJson(proxyMessagesResponse))
    );

    req.user = mockedUser;

    const pageSize = 2;
    const enrichResultData = false;
    const maximumId = aValidMessageId;
    const minimumId = aValidMessageId;

    // query params should be strings
    req.query = {
      page_size: `${pageSize}`,
      enrich_result_data: `${enrichResultData}`,
      maximum_id: maximumId,
      minimum_id: minimumId
    };

    const mockedParameters = {
      pageSize: pageSize,
      enrichResultData: enrichResultData,
      maximumId: maximumId,
      minimumId: minimumId
    };

    const controller = new CommunicationController(
      newMessageService,
      mockLollipopApiClient
    );

    const response = await controller.getMessagesByUser(req);

    expect(mockFnAppGetMessagesByUser).toHaveBeenCalledWith(
      mockedUser,
      mockedParameters
    );
    expect(response).toEqual({
      apply: expect.any(Function),
      kind: "IResponseSuccessJson",
      value: proxyMessagesResponse
    });
  });

  it("calls the getMessagesByUser on the CommunicationController with empty user", async () => {
    const req = mockReq();
    const res = mockRes();

    mockFnAppGetMessagesByUser.mockReturnValue(
      Promise.resolve(ResponseSuccessJson(proxyMessagesResponse))
    );

    req.user = "";

    const controller = new CommunicationController(
      newMessageService,
      mockLollipopApiClient
    );

    const response = await controller.getMessagesByUser(req);
    response.apply(res);

    expect(mockFnAppGetMessagesByUser).not.toBeCalled();
    expect(res.json).toHaveBeenCalledWith(badRequestErrorResponse);
  });
});

describe("CommunicationController#getMessage", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("calls the getMessage on the CommunicationController with valid values", async () => {
    const req = mockReq();

    mockFnAppGetMessage.mockReturnValue(
      Promise.resolve(ResponseSuccessJson(proxyMessageResponse))
    );

    req.user = mockedUser;
    req.params = { id: aValidMessageId };
    req.query = { public_message: "true" };

    const controller = new CommunicationController(
      newMessageService,
      mockLollipopApiClient
    );

    const response = await controller.getMessage(req);

    expect(mockFnAppGetMessage).toHaveBeenCalledWith(mockedUser, {
      id: aValidMessageId,
      public_message: true
    });
    expect(response).toEqual({
      apply: expect.any(Function),
      kind: "IResponseSuccessJson",
      value: proxyMessageResponse
    });
  });

  it("calls the getMessage on the CommunicationController with empty opional parameters", async () => {
    const req = mockReq();

    mockFnAppGetMessage.mockReturnValue(
      Promise.resolve(ResponseSuccessJson(proxyMessageResponse))
    );

    req.user = mockedUser;
    req.params = { id: aValidMessageId };

    const controller = new CommunicationController(
      newMessageService,
      mockLollipopApiClient
    );

    const response = await controller.getMessage(req);

    expect(mockFnAppGetMessage).toHaveBeenCalledWith(mockedUser, {
      id: aValidMessageId
    });
    expect(response).toEqual({
      apply: expect.any(Function),
      kind: "IResponseSuccessJson",
      value: proxyMessageResponse
    });
  });

  it("calls the getMessage on the CommunicationController with empty user", async () => {
    const req = mockReq();
    const res = mockRes();

    mockFnAppGetMessage.mockReturnValue(
      Promise.resolve(ResponseSuccessJson(proxyMessageResponse))
    );

    req.user = "";
    req.params = { id: anId };

    const controller = new CommunicationController(
      newMessageService,
      mockLollipopApiClient
    );

    const response = await controller.getMessage(req);
    response.apply(res);

    expect(mockFnAppGetMessage).not.toBeCalled();
    expect(res.json).toHaveBeenCalledWith(badRequestErrorResponse);
  });
});

describe("CommunicationController#getThirdPartyAttachment", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  const anAttachmentUrl = "an/Attachment/url/";
  const anAttachmentRequestPath =
    `/third-party-messages/${aValidMessageId}/attachments/${anAttachmentUrl}`;

  const buffer = Buffer.from(base64File);

  it("should fetch the message and its attachment list before downloading an attachment", async () => {
    const req = mockReq();
    req.originalUrl = anAttachmentRequestPath;

    req.user = mockedUser;
    req.params = {
      id: aValidMessageId,
      attachment_url: anAttachmentUrl
    };

    const thirdPartyMessageId = "provider-message-id";
    const getMessage = jest.fn().mockResolvedValue(
      E.right({
        status: 200,
        value: {
          message: {
            ...proxyThirdPartyMessageResponse,
            id: aValidMessageId,
            fiscal_code: mockedUser.fiscal_code,
            content: {
              ...proxyThirdPartyMessageResponse.content,
              third_party_data: {
                id: thirdPartyMessageId,
                configuration_id: aConfigurationId,
                has_attachments: true
              }
            }
          }
        }
      })
    );
    const getMessageDetails = jest.fn().mockResolvedValue(
      E.right({
        status: 200,
        value: { attachments: [{ id: "document", url: anAttachmentUrl }] }
      })
    );
    const pdf = Buffer.from(base64File, "base64");
    const downloadAttachment = jest.fn().mockResolvedValue(
      E.right({ status: 200, value: pdf })
    );
    const clientSpy = jest
      .spyOn(thirdPartyServiceClient, "getThirdPartyServiceClient")
      .mockReturnValue(() => ({
        getThirdPartyMessageDetails: getMessageDetails,
        getThirdPartyMessageAttachment: downloadAttachment,
        getThirdPartyMessagePrecondition: jest.fn()
      }));

    try {
      const service = new NewMessagesService({
        getMessage,
        getMessagesByUser: jest.fn(),
        upsertMessageStatusAttributes: jest.fn(),
        getRCConfiguration: jest.fn().mockResolvedValue(
          E.right({ status: 200, value: aRemoteContentConfigurationWithBothEnv })
        )
      });
      const controller = new CommunicationController(service, mockLollipopApiClient);

      const response = await controller.getRemoteContentAttachment(req);

      expect(getMessage).toHaveBeenCalledWith({
        fiscal_code: mockedUser.fiscal_code,
        id: aValidMessageId
      });
      expect(getMessageDetails).toHaveBeenCalledWith({ id: thirdPartyMessageId });
      expect(downloadAttachment).toHaveBeenCalledWith({
        id: thirdPartyMessageId,
        attachment_url: anAttachmentUrl
      });
      expect(getMessage.mock.invocationCallOrder[0]).toBeLessThan(
        getMessageDetails.mock.invocationCallOrder[0]
      );
      expect(getMessageDetails.mock.invocationCallOrder[0]).toBeLessThan(
        downloadAttachment.mock.invocationCallOrder[0]
      );
      expect(response).toMatchObject({ kind: "IResponseSuccessOctet", value: pdf });
    } finally {
      clientSpy.mockRestore();
    }
  });

  it("should preserve the query as issued when identifying an attachment", async () => {
    const req = mockReq();
    const query = "?attachmentIdx=0&name=an+attachment";
    req.originalUrl = `${anAttachmentRequestPath}${query}`;

    mockGetThirdPartyMessageFnApp.mockReturnValue(
      TE.of(proxyThirdPartyMessageResponse)
    );

    mockGetThirdPartyAttachment.mockReturnValue(
      Promise.resolve(ResponseSuccessOctet(buffer))
    );

    req.user = mockedUser;
    req.params = {
      id: aValidMessageId,
      attachment_url: anAttachmentUrl
    };
    const controller = new CommunicationController(
      newMessageService,
      mockLollipopApiClient
    );

    const response = await controller.getRemoteContentAttachment(req);

    expect(mockGetThirdPartyAttachment).toHaveBeenCalledWith(
      proxyThirdPartyMessageResponse,
      `${anAttachmentUrl}${query}`,
      aRemoteContentConfigurationWithBothEnv,
      undefined // we expect lollipopLocals to be undefined because lollipop is disabled here
    );

    expect(response).toEqual({
      apply: expect.any(Function),
      kind: "IResponseSuccessOctet",
      value: buffer
    });
  });

  it("should not call the getThirdPartyAttachment on the CommunicationController with empty user", async () => {
    const req = mockReq();
    const res = mockRes();

    mockGetThirdPartyAttachment.mockReturnValue(
      Promise.resolve(ResponseSuccessOctet(buffer))
    );

    req.user = "";
    req.params = {
      id: anId,
      attachment_url: anAttachmentUrl
    };

    const controller = new CommunicationController(
      newMessageService,
      mockLollipopApiClient
    );

    const response = await controller.getRemoteContentAttachment(req);
    response.apply(res);

    expect(mockGetThirdPartyAttachment).not.toBeCalled();
    expect(res.json).toHaveBeenCalledWith(badRequestErrorResponse);
  });
});

describe("CommunicationController#getRemoteContentPrecondition", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("should call the getRemoteContentPrecondition on the CommunicationController with valid values and without lollipopParams", async () => {
    const req = mockReq();

    mockGetThirdPartyMessageFnApp.mockReturnValue(
      TE.of(proxyThirdPartyMessageResponse)
    );

    mockGetThirdPartyPrecondition.mockReturnValue(
      Promise.resolve(ResponseSuccessJson(aThirdPartyPrecondition))
    );

    req.user = mockedUser;
    req.headers = lollipopRequiredHeaders;
    req.params = {
      id: aValidMessageId
    };

    const controller = new CommunicationController(
      newMessageService,
      mockLollipopApiClient
    );

    const response = await controller.getRemoteContentPrecondition(req);

    expect(mockGetThirdPartyPrecondition).toHaveBeenCalledWith(
      proxyThirdPartyMessageResponse,
      aRemoteContentConfigurationWithBothEnv,
      undefined
    );
    expect(mockGetThirdPartyMessageFnApp).toHaveBeenCalledWith(
      mockedUser.fiscal_code,
      req.params.id
    );

    expect(response).toEqual({
      apply: expect.any(Function),
      kind: "IResponseSuccessJson",
      value: aThirdPartyPrecondition
    });
  });

  it("should call the getRemoteContentPrecondition on the CommunicationController with valid values and with lollipopParams", async () => {
    const req = mockReq();

    dummyCheckIfLollipopIsEnabled.mockReturnValueOnce(TE.of(true));

    mockGetThirdPartyMessageFnApp.mockReturnValue(
      TE.of(proxyThirdPartyMessageResponse)
    );

    mockGetThirdPartyPrecondition.mockReturnValue(
      Promise.resolve(ResponseSuccessJson(aThirdPartyPrecondition))
    );

    req.user = mockedUser;
    req.headers = lollipopRequiredHeaders;
    req.params = {
      id: aValidMessageId
    };

    const controller = new CommunicationController(
      newMessageService,
      mockLollipopApiClient
    );

    const response = await controller.getRemoteContentPrecondition(req);

    expect(response).toEqual({
      apply: expect.any(Function),
      kind: "IResponseSuccessJson",
      value: aThirdPartyPrecondition
    });

    expect(mockGetThirdPartyPrecondition).toHaveBeenCalledWith(
      proxyThirdPartyMessageResponse,
      aRemoteContentConfigurationWithBothEnv,
      lollipopParams
    );
    expect(mockGetThirdPartyMessageFnApp).toHaveBeenCalledWith(
      mockedUser.fiscal_code,
      req.params.id
    );
  });
});

describe("CommunicationController#upsertMessageStatus", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  const proxyUpsertMessageStatusResponse = {
    is_read: true,
    is_archived: false
  };

  const aMessageStatusChange: MessageStatusChange = {
    change_type: Reading_Change_typeEnum.reading,
    is_read: true
  };

  it("calls the upsertMessage on the messagesService with valid values", async () => {
    const req = mockReq();

    mockFnAppUpsertMessageStatus.mockReturnValue(
      Promise.resolve(ResponseSuccessJson(proxyUpsertMessageStatusResponse))
    );

    req.user = mockedUser;
    req.params = { id: aValidMessageId };
    req.body = aMessageStatusChange;

    const controller = new CommunicationController(
      newMessageService,
      mockLollipopApiClient
    );

    const response = await controller.upsertMessageStatus(req);

    expect(mockFnAppUpsertMessageStatus).toHaveBeenCalledWith(
      mockedUser.fiscal_code,
      aValidMessageId,
      aMessageStatusChange
    );
    expect(response).toEqual({
      apply: expect.any(Function),
      kind: "IResponseSuccessJson",
      value: proxyUpsertMessageStatusResponse
    });
  });

  it.each`
    user          | pathParams      | body
    ${""}         | ${{ id: anId }} | ${aMessageStatusChange}
    ${mockedUser} | ${{}}           | ${aMessageStatusChange}
    ${mockedUser} | ${{ id: anId }} | ${{}}
  `(
    "should not call the upsertMessage on the CommunicationController with wrong parameters",
    async ({ user, pathParams, body }) => {
      const req = mockReq();
      const res = mockRes();

      mockFnAppUpsertMessageStatus.mockReturnValue(
        Promise.resolve(ResponseSuccessJson(proxyMessageResponse))
      );

      req.user = user;
      req.params = pathParams;
      req.body = body;

      const controller = new CommunicationController(
        newMessageService,
        mockLollipopApiClient
      );

      const response = await controller.upsertMessageStatus(req);
      response.apply(res);

      expect(mockFnAppUpsertMessageStatus).not.toBeCalled();
      expect(res.json).toHaveBeenCalledWith(badRequestErrorResponse);
    }
  );
});
