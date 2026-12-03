export type MainHttpContracts =
  | ServerSessionControllerCommandRequest
  | ServerSessionControllerCommandResponse
  | ServerSessionControllerHistoryRequest
  | ServerSessionControllerHistoryResponse
  | ServerStateTypesControllerListRequest
  | ServerStateTypesControllerListResponse
  | ServerStateTypesControllerSaveRequest
  | ServerStateTypesControllerSaveResponse
  | ServerContentIndexControllerReadRequest
  | ServerContentIndexControllerReadResponse
  | ServerContentIndexControllerPagesRequest
  | ServerContentIndexControllerPagesResponse
  | ServerContentIndexControllerAppearancesRequest
  | ServerContentIndexControllerAppearancesResponse
  | ServerContentIndexControllerInfoRequest
  | ServerContentIndexControllerInfoResponse
  | ServerContentIndexControllerMatchRequest
  | ServerContentIndexControllerMatchResponse
  | ServerContentIndexControllerSearchRequest
  | ServerContentIndexControllerSearchResponse
  | ServerConversationAiControllerGenerateRequest
  | ServerConversationAiControllerGenerateResponse
  | ServerCharacterAiControllerGenerateRequest
  | ServerCharacterAiControllerGenerateResponse
  | ServerStagingAssistControllerGenerateRequest
  | ServerStagingAssistControllerGenerateResponse
  | ServerAssistControllerGenerateRequest
  | ServerAssistControllerGenerateResponse
  | ServerAssistControllerApplyRequest
  | ServerAssistControllerApplyResponse
  | ServerConditionsControllerReadRequest
  | ServerConditionsControllerReadResponse
  | ServerConditionsControllerRemoveRequest
  | ServerConditionsControllerRemoveResponse
  | ServerConditionsControllerSaveRequest
  | ServerConditionsControllerSaveResponse
  | ServerConditionsControllerUsagesRequest
  | ServerConditionsControllerUsagesResponse
  | ServerRelationshipsControllerReadRequest
  | ServerRelationshipsControllerReadResponse
  | ServerRelationshipsControllerConfigurationRequest
  | ServerRelationshipsControllerConfigurationResponse
  | ServerRelationshipsControllerSaveConfigurationRequest
  | ServerRelationshipsControllerSaveConfigurationResponse
  | ServerRelationshipsControllerReputationRequest
  | ServerRelationshipsControllerReputationResponse
  | ServerRelationshipsControllerBehaviorRequest
  | ServerRelationshipsControllerBehaviorResponse
  | ServerRelationshipsControllerNotesRequest
  | ServerRelationshipsControllerNotesResponse
  | ServerRelationshipsControllerSaveRequest
  | ServerRelationshipsControllerSaveResponse
  | ServerCharactersControllerListRequest
  | ServerCharactersControllerListResponse
  | ServerCharactersControllerCreateRequest
  | ServerCharactersControllerCreateResponse
  | ServerCharactersControllerReadRequest
  | ServerCharactersControllerReadResponse
  | ServerCharactersControllerSaveRequest
  | ServerCharactersControllerSaveResponse
  | ServerCharactersControllerRemoveRequest
  | ServerCharactersControllerRemoveResponse
  | ServerCharactersControllerConvertRequest
  | ServerCharactersControllerConvertResponse
  | ServerConversationsControllerListRequest
  | ServerConversationsControllerListResponse
  | ServerConversationsControllerCreateRequest
  | ServerConversationsControllerCreateResponse
  | ServerConversationsControllerPlayRequest
  | ServerConversationsControllerPlayResponse
  | ServerConversationsControllerReadRequest
  | ServerConversationsControllerReadResponse
  | ServerConversationsControllerSaveRequest
  | ServerConversationsControllerSaveResponse
  | ServerConversationsControllerRemoveRequest
  | ServerConversationsControllerRemoveResponse
  | ServerConversationsControllerLayoutRequest
  | ServerConversationsControllerLayoutResponse
  | ServerConversationsControllerRestoreRequest
  | ServerConversationsControllerRestoreResponse
  | ServerConversationsControllerDuplicateRequest
  | ServerConversationsControllerDuplicateResponse
  | ServerConversationsControllerReadStatementRequest
  | ServerConversationsControllerReadStatementResponse
  | ServerConversationsControllerSaveStatementRequest
  | ServerConversationsControllerSaveStatementResponse
  | ServerReviewMessagesControllerListRequest
  | ServerReviewMessagesControllerListResponse
  | ServerReviewMessagesControllerSendRequest
  | ServerReviewMessagesControllerSendResponse
  | ServerReviewMessagesControllerEditionMessagesRequest
  | ServerReviewMessagesControllerEditionMessagesResponse
  | ServerReviewMessagesControllerBlockRequest
  | ServerReviewMessagesControllerBlockResponse
  | ServerReviewMessagesControllerRemoveActionRequest
  | ServerReviewMessagesControllerRemoveActionResponse
  | ServerEditionOutlineControllerOutlineRequest
  | ServerEditionOutlineControllerOutlineResponse
  | ServerEditionOutlineControllerPreviewRequest
  | ServerEditionOutlineControllerPreviewResponse
  | ServerEditionsControllerListRequest
  | ServerEditionsControllerListResponse
  | ServerEditionsControllerSubmitRequest
  | ServerEditionsControllerSubmitResponse
  | ServerEditionsControllerPrivacyRequest
  | ServerEditionsControllerPrivacyResponse
  | ServerEditionsControllerApproveRequest
  | ServerEditionsControllerApproveResponse
  | ServerEditionsControllerDisapproveRequest
  | ServerEditionsControllerDisapproveResponse
  | ServerEditionsControllerReviewRequest
  | ServerEditionsControllerReviewResponse
  | ServerEditionsControllerPublishRequest
  | ServerEditionsControllerPublishResponse
  | ServerEditionsControllerUnpublishRequest
  | ServerEditionsControllerUnpublishResponse
  | ServerEditionsControllerAccessRequest
  | ServerEditionsControllerAccessResponse
  | ServerEditionsControllerSaveAccessRequest
  | ServerEditionsControllerSaveAccessResponse
  | ServerEditionsControllerInviteRequest
  | ServerEditionsControllerInviteResponse
  | ServerEditionsControllerRevokeRequest
  | ServerEditionsControllerRevokeResponse
  | ServerStoryExportControllerDownloadRequest
  | ServerStoryExportControllerDownloadResponse
  | ServerPlaythroughControllerOpenRequest
  | ServerPlaythroughControllerOpenResponse
  | ServerPlaythroughControllerSaveRequest
  | ServerPlaythroughControllerSaveResponse
  | ServerPlaythroughControllerRelationshipsRequest
  | ServerPlaythroughControllerRelationshipsResponse
  | ServerPlaythroughControllerResetRequest
  | ServerPlaythroughControllerResetResponse
  | ServerCommentsControllerSendRequest
  | ServerCommentsControllerSendResponse
  | ServerCommentsControllerListRequest
  | ServerCommentsControllerListResponse
  | ServerCommentsControllerPolicyRequest
  | ServerCommentsControllerPolicyResponse
  | ServerCommentsControllerSetPolicyRequest
  | ServerCommentsControllerSetPolicyResponse
  | ServerCreationPortraitControllerGenerateRequest
  | ServerCreationPortraitControllerGenerateResponse
  | ServerTrashControllerReadRequest
  | ServerTrashControllerReadResponse
  | ServerTrashControllerCountsRequest
  | ServerTrashControllerCountsResponse
  | ServerTrashControllerRestoreRequest
  | ServerTrashControllerRestoreResponse
  | ServerStoriesControllerListRequest
  | ServerStoriesControllerListResponse
  | ServerStoriesControllerDuplicatePageRequest
  | ServerStoriesControllerDuplicatePageResponse
  | ServerStoriesControllerDeletePageRequest
  | ServerStoriesControllerDeletePageResponse
  | ServerStoriesControllerSetCoverRecordRequest
  | ServerStoriesControllerSetCoverRecordResponse
  | ServerStoriesControllerUploadCoverRequest
  | ServerStoriesControllerUploadCoverResponse
  | ServerStoriesControllerImageRequest
  | ServerStoriesControllerImageResponse
  | ServerStoriesControllerAuthorImageRequest
  | ServerStoriesControllerAuthorImageResponse
  | ServerStoryStatesControllerSelectionRequest
  | ServerStoryStatesControllerSelectionResponse
  | ServerStoryStatesControllerSelectRequest
  | ServerStoryStatesControllerSelectResponse
  | ServerStoryStatesControllerOptionsRequest
  | ServerStoryStatesControllerOptionsResponse
  | ServerStoryStatesControllerUsageSummaryRequest
  | ServerStoryStatesControllerUsageSummaryResponse
  | ServerStoryStatesControllerUsageDetailsRequest
  | ServerStoryStatesControllerUsageDetailsResponse
  | ServerStoryStatesControllerAssociationsRequest
  | ServerStoryStatesControllerAssociationsResponse
  | ServerStoryStatesControllerListRequest
  | ServerStoryStatesControllerListResponse
  | ServerStoryStatesControllerSaveRequest
  | ServerStoryStatesControllerSaveResponse
  | ServerStoryStatesControllerAnalyzeRequest
  | ServerStoryStatesControllerAnalyzeResponse
  | ServerStoryStatesControllerRemoveRequest
  | ServerStoryStatesControllerRemoveResponse
  | ServerImageInputControllerCatalogRequest
  | ServerImageInputControllerCatalogResponse
  | ServerImageInputControllerGenerateRequest
  | ServerImageInputControllerGenerateResponse
  | ServerImageRecordsControllerCatalogRequest
  | ServerImageRecordsControllerCatalogResponse
  | ServerImageRecordsControllerCreateRequest
  | ServerImageRecordsControllerCreateResponse
  | ServerImageRecordsControllerReadRequest
  | ServerImageRecordsControllerReadResponse
  | ServerImageRecordsControllerWriteRequest
  | ServerImageRecordsControllerWriteResponse
  | ServerImageRecordsControllerEventsRequest
  | ServerImageRecordsControllerEventsResponse
  | ServerImageRecordsControllerLeaseRequest
  | ServerImageRecordsControllerLeaseResponse
  | ServerImageRecordsControllerGenerateRequest
  | ServerImageRecordsControllerGenerateResponse
  | ServerImageRecordsControllerPublicFileRequest
  | ServerImageRecordsControllerPublicFileResponse
  | ServerImageRecordsControllerFileRequest
  | ServerImageRecordsControllerFileResponse
  | ServerImageRecordsControllerSourceRequest
  | ServerImageRecordsControllerSourceResponse
  | ServerImageRecordsControllerReleaseRequest
  | ServerImageRecordsControllerReleaseResponse
  | StoryServerStoriesControllerSessionRequest
  | StoryServerStoriesControllerSessionResponse
  | StoryServerStoriesControllerListRequest
  | StoryServerStoriesControllerListResponse
  | StoryServerStoriesControllerCreateRequest
  | StoryServerStoriesControllerCreateResponse
  | StoryServerStoriesControllerEditRequest
  | StoryServerStoriesControllerEditResponse
  | StoryServerStoriesControllerImageRequest
  | StoryServerStoriesControllerImageResponse
  | StoryServerStoriesControllerQueryRequest
  | StoryServerStoriesControllerQueryResponse
  | StoryServerStoriesControllerReadRequest
  | StoryServerStoriesControllerReadResponse
  | StoryServerStoriesControllerSaveRequest
  | StoryServerStoriesControllerSaveResponse
  | StoryServerStoriesControllerInitializeRequest
  | StoryServerStoriesControllerInitializeResponse
  | StoryServerPlayerControllerReadRequest
  | StoryServerPlayerControllerReadResponse
  | StoryServerPlayerControllerAdvanceRequest
  | StoryServerPlayerControllerAdvanceResponse
  | StoryServerPlayerControllerCommandRequest
  | StoryServerPlayerControllerCommandResponse
  | StoryServerPlayerControllerHistoryRequest
  | StoryServerPlayerControllerHistoryResponse
  | StoryServerReaderControllerSessionRequest
  | StoryServerReaderControllerSessionResponse
  | StoryServerReaderControllerRead_0ReadRequest
  | StoryServerReaderControllerRead_0ReadResponse
  | StoryServerReaderControllerRead_0AdvanceRequest
  | StoryServerReaderControllerRead_0AdvanceResponse
  | StoryServerReaderControllerRead_1CommandRequest
  | StoryServerReaderControllerRead_1CommandResponse
  | StoryServerReaderControllerRead_1HistoryRequest
  | StoryServerReaderControllerRead_1HistoryResponse
  | StoryServerReaderControllerImageRequest
  | StoryServerReaderControllerImageResponse
  | StoryServerCollectionControllerOpalfernRequest
  | StoryServerCollectionControllerOpalfernResponse
  | StoryServerPublicationControllerCaptureRequest
  | StoryServerPublicationControllerCaptureResponse
  | StoryServerAccessControllerReadRequest
  | StoryServerAccessControllerReadResponse
  | StoryServerAccessControllerEditRequest
  | StoryServerAccessControllerEditResponse
  | StoryServerDeliveryControllerReadRequest
  | StoryServerDeliveryControllerReadResponse
  | StoryServerAuthorTokensControllerListRequest
  | StoryServerAuthorTokensControllerListResponse
  | StoryServerAuthorTokensControllerCreateRequest
  | StoryServerAuthorTokensControllerCreateResponse
  | StoryServerAuthorTokensControllerRevokeRequest
  | StoryServerAuthorTokensControllerRevokeResponse;
export type Server_95 = string;
export type Server_10767 = null | StoryImageRecord;
export type Server_622 = number;
export type Server_1027 = null | string;
export type Server_14194 = null | StoryPlaceRecord;
export type Server_176 = string[];
export type Server_15215 = PlaceExit[];
export type Server_11724 = null | number;
export type Server_15218 = PlaceCharacter[];
export type Server_15221 = PlaceItem[];
export type Server_516 = false | true;
export type Server_11319 = NamedTypographyStyle[];
export type Server_11321 = Record<string, string>;
export type Server_11030 = null | VisitTracking;
export type Server_11033 = null | StoryImageCrop;
export type Server_15224 = MetaStateInput[];
export type Server_517 = null | string;
export type Server_14553 = Server_517[];
export type Server_15227 = MetaStateCell[];
export type Server_15230 = MetaStateOutput[];
export type Server_15236 = "all" | "diverge";
export type Server_10772 = StateValue[];
export type Server_9835 = StoryState[];
export type Server_10965 = Server_10963[];
export type Server_15414 = Server_15412[];
export type Server_9861 = "conversation" | "story";
export type Server_9446 = 0 | 1 | -1;
export type Server_15362 = Server_15360[];
export type Server_15471 = Server_15469[];
export type Server_10912 = Server_10910[];
export type Server_11004 = Record<string, number>;
export type Server_8773 =
  null | ChoiceIF | StoryState | ConversationRecord | Server_8771;
export type Server_15548 = ChoiceOutcomeIF[];
export type Server_10462 = Server_10460[];
export type Server_10282 = string | number | false | true;
export type Server_10756 = Server_10755[];
export type Server_10033 =
  | "state"
  | "start"
  | "connector"
  | "exit"
  | "predicate"
  | "regard"
  | "test"
  | "and"
  | "or"
  | "sum";
export type Server_10759 = null | Server_10758;
export type Server_10072 = "value" | "gates";
export type Server_10132 =
  "state" | "subject" | "trait" | "skill" | "item_quality" | "tag";
export type Server_10161 =
  "=" | "!=" | ">" | ">=" | "<" | "<=" | "exists" | "!exists" | "earned";
export type Server_4800 = string | number | false | true;
export type Server_10266 = "=" | "!=" | ">" | ">=" | "<" | "<=";
export type Server_10754 = Server_10422[];
export type Server_15550 = ChoiceResponseIF[];
export type Server_15552 = ChoiceScenarioResponseIF[];
export type Server_15554 = ChoiceScenarioIF[];
export type Server_10780 = "permanent" | "once_per_option" | "repeatable";
export type Server_10787 = "never" | "after_first" | "always";
export type Server_12278 = "once" | "else" | "normal";
export type Server_10336 = ConversationLink[];
export type Server_10341 = null | Server_10339;
export type Server_10344 = "single" | "multiple";
export type Server_29 = string | number;
export type Server_10346 = CharacterActionConsequence[];
export type Server_12647 =
  | "end"
  | "condition"
  | "conversation"
  | "entry"
  | "avatar_branch"
  | "connector"
  | "exit"
  | "chapter"
  | "statement"
  | "conversation_link"
  | "result"
  | "regard_change"
  | "once"
  | "else";
export type Server_10338 = ConversationNode[];
export type Server_1862 = null | number;
export type Server_15556 = ValueBracket[];
export type Server_11025 = StorySectionGate[];
export type Server_8764 =
  | "end"
  | "choice"
  | "condition"
  | "conversation"
  | "note"
  | "section"
  | "container"
  | "entry"
  | "value_branch"
  | "avatar_branch"
  | "connector"
  | "exit"
  | "state_change"
  | "state_branch";
export type Server_14675 = Server_14674[];
export type Server_14801 = CharacterAction[];
export type Server_14677 = ConversationResultEffect[];
export type ServerStateTypesControllerListResponse = StateType[];
export type Server_15930 = "revisit";
export type Server_15945 =
  | "choices"
  | "conversations"
  | "characters"
  | "states"
  | "conditions"
  | "images"
  | "meta_states"
  | "places"
  | "sections"
  | "statements";
export type ServerContentIndexControllerReadResponse = ContentCatalogEntry[];
export type ServerContentIndexControllerPagesResponse = ContentPageRecord[];
export type Server_16259 = "conversation" | "container" | "root";
export type ServerContentIndexControllerAppearancesResponse =
  ChapterAppearance[];
export type Server_16305 = ContentResourceUsage[];
export type Server_16307 = StateUsageSummary[];
export type Server_16982 = ContentSearchHit[];
export type Server_16985 = ContentSearchMatch[];
export type ServerCharacterAiControllerGenerateResponse =
  CharacterGenerateResult | Server_19870;
export type Server_19102 = null | Appraisal;
export type Server_19114 = CharacterAbility[];
export type Server_19205 = null | Server_19203;
export type Server_19203 = CharacterQuality[];
export type Server_19293 = null | CharacterRegard;
export type Server_19299 = null | CharacterTraits;
export type Server_19306 = null | CharacterDeath;
export type Server_18769 = "birthdate" | "numeric";
export type Server_19879 = "upload" | "generated";
export type Server_19885 = "cover" | "contain";
export type Server_19893 = "left" | "center" | "right";
export type Server_19899 = "center" | "top" | "bottom";
export type Server_18603 = Server_18601[];
export type Server_18724 = null | Server_18711;
export type Server_18936 = null | Server_18923;
export type Server_18923 = Server_18921[];
export type Server_19021 = null | Server_19019;
export type Server_19080 = null | Server_19078;
export type Server_21182 = Server_21180[];
export type Server_21251 = "choice" | "panel" | "completion";
export type Server_21294 = Server_21292[];
export type Server_21270 = Server_21268[];
export type Server_21216 = Server_21214[];
export type Server_21656 = Server_21655[];
export type Server_21660 = "chapter" | "continuous";
export type Server_21658 = Server_21657[];
export type Server_8736 = StorySectionRecord[];
export type Server_11179 = "chapter" | "continuous" | "pause";
export type Server_11077 = StorySectionLinkRecord[];
export type Server_23446 = "and" | "or";
export type Server_23511 = Server_23509[];
export type Server_23463 = Server_23461[];
export type Server_23395 = null | "state" | "role" | "item" | "achievement";
export type Server_23538 = Server_23536[];
export type Server_23832 = Server_23831[];
export type Server_23835 = null | Server_23834;
export type Server_23830 = Server_23332[];
export type Server_16501 = "choice" | "conversation" | "story" | "chapter";
export type ServerConditionsControllerUsagesResponse = ConditionUsage[];
export type Server_11932 = Server_11931[];
/**
 * Items: Unconstrained at the TypeScript boundary; see runtime validation in this operation’s contract trace.
 */
export type Server_5061 = {
  [k: string]: unknown;
}[];
export type Server_25139 = null | Server_25137;
export type ServerRelationshipsControllerSaveResponse =
  Server_25634 | Server_25635 | Server_25636;
export type StoryServer_90 = null | number;
export type StoryServer_91 = string;
export type StoryServer_94 = null | Appraisal1;
export type StoryServer_122 = number;
export type StoryServer_128 = false | true;
export type StoryServer_130 = CharacterAbility1[];
export type StoryServer_134 = null | StoryServer_132;
export type StoryServer_132 = CharacterQuality1[];
export type StoryServer_135 = null | string;
export type StoryServer_136 = string[];
export type StoryServer_139 = null | CharacterRegard1;
export type StoryServer_141 = null | CharacterTraits1;
export type StoryServer_89 = null | number;
export type StoryServer_144 = null | CharacterDeath1;
export type StoryServer_150 = "numeric" | "birthdate";
export type StoryServer_151 = null | string;
export type StoryServer_154 = Record<string, string>;
export type ServerCharactersControllerListResponse = CharacterRecord[];
export type ServerConversationsControllerListResponse = {
  id: string;
  story_id: string;
  name: string;
  [k: string]: unknown;
}[];
export type Server_12264 = "once" | "else" | "normal";
export type Server_26093 = Server_26091[];
export type Server_9777 =
  | "end"
  | "condition"
  | "conversation"
  | "entry"
  | "avatar_branch"
  | "connector"
  | "exit"
  | "chapter"
  | "statement"
  | "conversation_link"
  | "result"
  | "regard_change"
  | "once"
  | "else";
export type Server_9058 = null | Server_9045;
export type Server_9091 = "single" | "multiple";
export type Server_9494 = Server_9492[];
export type Server_9602 = null | Server_9589;
export type Server_9903 = Server_9901[];
export type Server_10280 = Server_10279[];
export type Server_10284 = null | Server_10283;
export type Server_10273 = Server_9728[];
export type Server_9800 = Server_9798[];
export type Server_12198 = ConversationIdentity[];
export type Server_13040 = null | Appraisal;
export type Server_13046 = "default" | "custom" | "stranger";
export type Server_12203 = Relationship[];
export type Server_12206 = GeneralReputation[];
export type Server_12209 = Server_12208[];
export type Server_12210 = ConversationRecord[];
export type ServerReviewMessagesControllerListResponse = Server_29478[];
export type Server_29479 = Server_29478[];
export type Server_13102 = AvatarIdentity[];
export type Server_30427 = Server_30426[];
export type ServerEditionsControllerListResponse = unknown[];
export type ServerEditionsControllerDisapproveResponse = null;
export type Server_31214 = null | EditionRevisions;
export type ServerStoryExportControllerDownloadResponse = ArrayBuffer;
export type Validator_26__Schema0 =
  | string
  | number
  | boolean
  | null
  | Validator_26__Schema0[]
  | {
      [k: string]: Validator_26__Schema0;
    };
export type Validator_26__Schema1 =
  | string
  | number
  | boolean
  | null
  | Validator_26__Schema1[]
  | {
      [k: string]: Validator_26__Schema1;
    };
export type Validator_26__Schema2 =
  | string
  | number
  | boolean
  | null
  | Validator_26__Schema2[]
  | {
      [k: string]: Validator_26__Schema2;
    };
export type Validator_26__Schema3 =
  | string
  | number
  | boolean
  | null
  | Validator_26__Schema3[]
  | {
      [k: string]: Validator_26__Schema3;
    };
export type Validator_26__Schema4 =
  | string
  | number
  | boolean
  | null
  | Validator_26__Schema4[]
  | {
      [k: string]: Validator_26__Schema4;
    };
export type Validator_26__Schema5 =
  | string
  | number
  | boolean
  | null
  | Validator_26__Schema5[]
  | {
      [k: string]: Validator_26__Schema5;
    };
export type Server_13972 = CharacterActionRecord[];
export type Server_33468 = RelationshipNote[];
export type Server_33471 = RelationshipProjection[];
export type ServerCommentsControllerSendResponse = Server_34089 | Server_34090;
export type Server_34081 = "https://non-linear.discourse.group/";
export type ServerCommentsControllerListResponse = {
  id: string;
  story_id: string;
  creator_id: string;
  body: string;
  created_at: string;
  author_id: string | null;
  edition_id: string | null;
  maturity_level: number;
  maturity_snapshot: unknown;
  moderation_state: string;
  moderation_result: unknown;
  language_problematic: boolean;
  language_aggregate_exempt: boolean;
  scope: string;
  title: string;
  tone: string;
  target: string;
  page_id: string | null;
  page_title: string | null;
  snapshot: string | null;
  resolved_at: string | null;
  resolver_id: string | null;
  reviewed_at: string | null;
  reviewer_id: string | null;
  [k: string]: unknown;
}[];
export type Server_34555 = "word" | "regex";
export type Server_30120 = ModerationLanguageTerm[];
export type Server_34711 = "places" | "sections";
export type Server_34739 = Server_34736[];
export type Server_34772 = Server_34769[];
export type Server_35169 = "link" | "block";
export type Server_35584 = null | "young" | "general" | "adult";
export type Server_35590 = "pending" | "approved" | "unsubmitted";
export type ServerStoriesControllerListResponse = StorySummary[];
export type Server_35873 = "ai" | "family" | "friend" | "pseudonym";
export type Server_35864 = AuthorRecord[];
export type Server_10766 = null | StoryImageRecord;
export type Server_35876 = null | StoryTime;
export type Server_35882 =
  "year" | "recent" | "date" | "era" | "near_future" | "far_future" | "fantasy";
export type Server_35955 =
  | "prehistoric"
  | "ancient"
  | "classical"
  | "medieval"
  | "renaissance"
  | "early_modern"
  | "enlightenment"
  | "industrial"
  | "victorian"
  | "edwardian"
  | "world_war_one"
  | "interwar"
  | "world_war_two"
  | "postwar"
  | "late_twentieth"
  | "contemporary"
  | "heian"
  | "edo"
  | "ming"
  | "qing";
export type Server_35963 = "reader" | "character_choice" | "fixed_character";
export type ServerStoriesControllerImageResponse = ArrayBuffer;
export type ServerStoriesControllerAuthorImageResponse = ArrayBuffer;
export type Server_10343 = "single" | "multiple";
export type ServerStoryStatesControllerOptionsResponse = {
  key: string;
  name: string;
  states: {
    id: string;
    name: string;
    active: boolean;
    value_id: string;
    [k: string]: unknown;
  }[];
  [k: string]: unknown;
}[];
export type ServerStoryStatesControllerUsageSummaryResponse =
  StateUsageSummary[];
export type Server_37835 = "conversation" | "meta_state" | "container" | "root";
export type ServerStoryStatesControllerUsageDetailsResponse =
  StateAssociationUsage[];
export type ServerStoryStatesControllerAssociationsResponse =
  StateAssociationUsage[];
export type ServerStoryStatesControllerListResponse = StoryState[];
export type ServerImageInputControllerCatalogResponse = StoryImageRecord[];
export type StoryServer_173 = "upload" | "generated";
export type StoryServer_181 = "contain" | "cover";
export type StoryServer_189 = "left" | "center" | "right";
export type StoryServer_195 = "center" | "top" | "bottom";
export type ServerImageRecordsControllerCatalogResponse = ImageInputRecord1[];
export type ServerImageRecordsControllerPublicFileResponse = ArrayBuffer;
export type ServerImageRecordsControllerFileResponse = ArrayBuffer;
export type ServerImageRecordsControllerSourceResponse = ArrayBuffer;
export type StoryServer_831 = StoryServer_830[];
export type StoryServerStoriesControllerCreateResponse =
  StoryServer_891 | StoryServer_892;
export type StoryServer_905 = "string" | "number" | "bool" | "void";
export type StoryServer_912 = "string" | "number" | "bool";
export type StoryServer_907 = Parameter[];
export type StoryServer_897 = Action[];
export type StoryServer_344 = "normal" | "italic";
export type StoryServer_348 = "left" | "center" | "right" | "justify";
export type StoryServer_352 = "none" | "underline";
export type StoryServer_914 = StudioCatalogImage[];
export type StoryServer_925 =
  StoryServer_920 | StoryServer_921 | StoryServer_922 | StoryServer_923;
export type StoryServer_932 = "string" | "number" | "bool";
export type StoryServer_941 = "single" | "bundle";
export type StoryServer_943 = InventoryRequirement[];
export type StoryServer_949 = "all" | "any";
export type StoryServer_968 =
  "eq" | "gte" | "lt" | "lte" | "range" | "benchmark";
export type StoryServer_969 = string | number;
export type StoryServer_970 = null | string | number | false | true;
export type StoryServer_954 = FactExpression[];
export type StoryServer_971 =
  null | string | number | false | true | StoryServer_136;
export type StoryServer_951 = StateRule[];
export type StoryServer_990 =
  | "conversation"
  | "choice"
  | "inventory_branch"
  | "completion"
  | "jump"
  | "panel"
  | "terminator"
  | "branch"
  | "group"
  | "requirement"
  | "update";
export type StoryServer_997 = null | StudioPageImage;
export type StoryServer_1007 =
  "completion" | "jump" | "terminator" | "continue";
export type StoryServer_992 = StudioOption[];
export type StoryServer_410 =
  null | string | number | false | true | StoryServer_408 | StoryServer_409;
export type StoryServer_408 = StoryServer_410[];
export type StoryServer_406 = PlayerLayout[];
export type StoryServer_919 = StudioContent[];
export type StoryServer_1014 = "node" | "record";
export type StoryServer_1009 = StudioReference[];
export type StoryServer_1020 = TruthFact | NumericFact | ListFact | TextFact;
export type StoryServer_1022 = null | false | true;
export type StoryServer_1029 = "user" | "system";
export type StoryServer_1034 = "avatar-name" | string;
export type StoryServer_1037 = NumericBenchmark[];
export type StoryServer_1039 = null | string | StoryServer_136;
export type StoryServer_1040 = FactOption[];
export type StoryServer_1021 = StoryServer_1020[];
export type StoryServer_1058 =
  | "conversation"
  | "story"
  | "fact"
  | "character"
  | "content"
  | "image"
  | "place"
  | "state";
export type StoryServer_1069 =
  "branch" | "group" | "collection" | "root" | "sequence" | "stage";
export type StoryServer_1044 = ContainmentNode[];
export type StoryServer_1080 =
  | "conversation"
  | "fact"
  | "node"
  | "character"
  | "content"
  | "image"
  | "place"
  | "state_item"
  | "state_option"
  | "state_rule";
export type StoryServer_1085 = "member" | "payload";
export type StoryServer_1071 = ContainmentRecord[];
export type StoryServer_1108 =
  "jump" | "branch" | "group" | "requirement" | "update" | "stage" | "stop";
export type StoryServer_1087 = StateItemPayload[];
export type StoryServer_1110 = StateBranchOption[];
export type StoryServer_1111 = true;
export type StoryServer_249 = "circle" | "oval" | "smile";
export type StoryServer_254 = "none" | "round" | "square";
export type StoryServer_265 =
  "normal" | "thick" | "mohawk" | "womanLong" | "womanShort";
export type StoryServer_270 = "smile" | "laugh" | "peace";
export type StoryServer_275 = "round" | "short" | "long";
export type StoryServer_280 = "short" | "hoody" | "polo";
export type StoryServer_1120 = BiographyField[];
export type StoryServer_1121 = "upload" | "avatar" | "none";
export type StoryServer_1128 = "avatar" | "generic" | "standard";
export type StoryServer_1113 = StoryPerson[];
export type StoryServer_1131 = number[];
export type StoryServer_1132 = StoryServer_1131[];
export type StoryServer_1133 = "indefinite" | "point" | "area";
export type StoryServer_1130 = StoryPlace[];
export type StoryServer_1143 = "jump" | "statements" | "decision" | "terminal";
export type StoryServer_1144 = Statement[];
export type StoryServer_1135 = Conversation[];
export type StoryServer_1146 = "actions";
export type StoryServer_1148 = CarryingCapacity[];
export type StoryServer_1151 = ItemInstance[];
export type StoryServer_1154 = ItemType[];
export type StoryServer_1161 = SellingProfile[];
export type StoryServer_1158 = RoleSelling[];
export type StoryServer_1163 = StoryShop[];
export type StoryServer_1322 =
  | "actions"
  | "story"
  | "containment_nodes"
  | "containment_records"
  | "contents"
  | "pages"
  | "references"
  | "facts"
  | "people"
  | "places"
  | "conversations"
  | "state_items"
  | "state_rules"
  | "state_options"
  | "image_catalog"
  | "item_types"
  | "item_instances"
  | "shops"
  | "carrying_capacities"
  | "role_selling";
export type StoryServer_1255 = StudioResource[];
export type StoryServerStoriesControllerImageResponse = ArrayBuffer;
export type StoryServer_2019 =
  | "page"
  | "actions"
  | "place"
  | "state"
  | "facts"
  | "people"
  | "places"
  | "conversations"
  | "flow"
  | "inventory"
  | "catalog"
  | "images";
export type StoryServerStoriesControllerInitializeResponse =
  StoryServer_2066 | StoryServer_2067;
export type StoryServer_201 = PlayerInventoryItem[];
export type StoryServer_204 = StoryServer_203[];
export type StoryServer_227 =
  | "choose"
  | "complete"
  | "restart"
  | "buy_item"
  | "drop_item"
  | "sell_item"
  | "take_item"
  | "select_avatar";
export type StoryServer_240 = "male" | "female" | "none" | "other";
export type StoryServer_229 = PlayerAvatar[];
export type StoryServer_207 = PlayerAction[];
export type StoryServer_287 = "complete" | "playing" | "start";
export type StoryServer_292 = null | string | number | false | true;
export type StoryServer_290 = StoryServer_289[];
export type StoryServer_293 = null | PlayerAvatar;
export type StoryServer_295 = null | StoryServer_294;
export type StoryServer_297 = StoryServer_296[];
export type StoryServer_398 = TextNode[];
export type StoryServer_395 = Choice[];
export type StoryServer_404 = null | Place;
export type StoryServer_383 =
  "page" | "conversation" | "choice" | "end" | "error";
export type StoryServer_392 = ContentUnit[];
export type StoryServer_416 = HistoryEntry[];
export type StoryServerReaderControllerImageResponse = ArrayBuffer;
export type StoryServer_2999 = null | StoryServer_2947;
export type StoryServer_3040 = StoryServer_2999[];
export type StoryServer_3130 = AuthorTokenSummary[];

export interface ServerSessionControllerCommandRequest {
  path: {
    story_id: string;
    id: string;
  };
  body: {
    avatar_id?: string;
    checkpoint_id: string;
    command_id: string;
    conversation_id?: string;
    entry_index?: number;
    kind: "resume" | "choose" | "conversation" | "avatar" | "note";
    note?: {
      page_id: string;
      value: string;
    };
    option_id?: string;
    playthrough_number: number;
  };
}
export interface ServerSessionControllerCommandResponse {
  [k: string]: unknown;
}
export interface ServerSessionControllerHistoryRequest {
  path: {
    story_id: string;
    id: string;
    entry_index: string;
  };
}
export interface ServerSessionControllerHistoryResponse {
  content: Server_14098;
  conversations: Server_15210ConversationsByKey;
  [k: string]: unknown;
}
export interface Server_14098 {
  section?: StorySectionRecord;
  content_editor_state?: Server_95;
  lead_image?: Server_10767;
  lead_image_id?: Server_1027;
  lead_image_position?: Server_622;
  place?: Server_14194;
  revisit_editor_state?: Server_1027;
  revisit_enabled?: Server_516;
  typography?: StoryTypography;
  editor_state: string;
  root_id: string;
  root_title: string;
  visit_tracking?: Server_11030;
  block_name?: Server_95;
  image_node?: Server_10767;
  preformatted?: Server_516;
  place_prefix?: Server_516;
  expose_place_characters?: Server_516;
  expose_place_items?: Server_516;
  lead_image_background?: Server_1027;
  lead_image_crop?: Server_11033;
  lead_image_height?: Server_622;
  show_lead_image?: Server_516;
  show_title?: Server_516;
  version_id?: Server_95;
  version_key?: Server_95;
  revisited?: Server_516;
  [k: string]: unknown;
}
export interface StorySectionRecord {
  document?: StoryContentDocument;
  dependencies?: Server_10323;
  updated_at?: Server_95;
  gate_spacing?: Server_622;
  created_at?: Server_95;
  chapter_id?: Server_95;
  reusable?: Server_516;
  source_section_id?: Server_95;
  kind_value_basis?: RecordVersion;
  resource_version_id?: Server_95;
  resource_version_key?: Server_95;
  selection_version_id?: Server_95;
  selection_version_key?: Server_95;
  resource_only?: Server_516;
  conversation_id?: Server_95;
  regard_branch?: Server_516;
  has_content?: Server_516;
  choice_images?: Server_10797ByKey;
  lead_image?: Server_10767;
  lead_image_id?: Server_1027;
  lead_image_position?: Server_622;
  place_id?: Server_1027;
  revisit_enabled?: Server_516;
  play?: Server_11019;
  block_id?: Server_1027;
  kind_value?: Server_8773;
  state_id?: Server_1027;
  state_change_mode?: Server_10344;
  state_value_id?: Server_1027;
  state_reassigned?: Server_516;
  value_branch?: ValueBranch;
  branch_value_ids?: Server_176;
  input_gates?: Server_11025;
  output_gates?: Server_11025;
  content: string;
  description: string;
  id: string;
  is_required?: Server_516;
  kind: Server_8764;
  parent_part_id: Server_517;
  position: Server_11027;
  title: string;
  visit_tracking?: Server_11030;
  block_name?: Server_95;
  image_node?: Server_10767;
  preformatted?: Server_516;
  place_prefix?: Server_516;
  expose_place_characters?: Server_516;
  expose_place_items?: Server_516;
  lead_image_background?: Server_1027;
  lead_image_crop?: Server_11033;
  lead_image_height?: Server_622;
  show_lead_image?: Server_516;
  show_title?: Server_516;
  version_id?: Server_95;
  version_key?: Server_95;
  [k: string]: unknown;
}
export interface StoryContentDocument {
  section?: StorySectionRecord;
  content_editor_state?: Server_95;
  lead_image?: Server_10767;
  lead_image_id?: Server_1027;
  lead_image_position?: Server_622;
  place?: Server_14194;
  revisit_editor_state?: Server_1027;
  revisit_enabled?: Server_516;
  typography?: StoryTypography;
  editor_state: string;
  root_id: string;
  root_title: string;
  visit_tracking?: Server_11030;
  block_name?: Server_95;
  image_node?: Server_10767;
  preformatted?: Server_516;
  place_prefix?: Server_516;
  expose_place_characters?: Server_516;
  expose_place_items?: Server_516;
  lead_image_background?: Server_1027;
  lead_image_crop?: Server_11033;
  lead_image_height?: Server_622;
  show_lead_image?: Server_516;
  show_title?: Server_516;
  version_id?: Server_95;
  version_key?: Server_95;
  [k: string]: unknown;
}
export interface StoryImageRecord {
  maturity_level?: Server_622;
  byte_size: number;
  height: number;
  id: string;
  name: string;
  url: string;
  width: number;
  version_id?: Server_95;
  version_key?: Server_95;
  [k: string]: unknown;
}
export interface StoryPlaceRecord {
  editor_state?: Server_95;
  id: string;
  name: string;
  image_node?: Server_10767;
  connector_target_id?: Server_1027;
  parent_place_id?: Server_1027;
  position?: PlacePosition;
  connections?: Server_176;
  exit_gates?: Server_15215;
  image_id?: Server_1027;
  address?: Server_95;
  latitude?: Server_11724;
  longitude?: Server_11724;
  character_ids?: Server_176;
  characters?: Server_15218;
  items?: Server_15221;
  version_id?: Server_95;
  version_key?: Server_95;
  [k: string]: unknown;
}
export interface PlacePosition {
  x: number;
  y: number;
  [k: string]: unknown;
}
export interface PlaceExit {
  id: string;
  name: string;
  connections?: Server_176;
  target_id?: Server_95;
  position: PlacePosition;
  [k: string]: unknown;
}
export interface PlaceCharacter {
  id: string;
  name: string;
  [k: string]: unknown;
}
export interface PlaceItem {
  id: string;
  name: string;
  description: string;
  [k: string]: unknown;
}
export interface StoryTypography {
  h1: StoryTypographyStyle;
  h2: StoryTypographyStyle;
  h3: StoryTypographyStyle;
  h4: StoryTypographyStyle;
  body: StoryTypographyStyle;
  version_id?: Server_95;
  version_key?: Server_95;
  custom_styles?: Server_11319;
  section_styles?: Server_11321;
  [k: string]: unknown;
}
export interface StoryTypographyStyle {
  color: string;
  font_family: string;
  font_size: number;
  font_weight: number;
  [k: string]: unknown;
}
export interface NamedTypographyStyle {
  color: string;
  font_family: string;
  font_size: number;
  font_weight: number;
  background_color?: Server_95;
  id: string;
  name: string;
  override_header_font_family?: Server_516;
  padding_x: number;
  padding_y: number;
  [k: string]: unknown;
}
export interface VisitTracking {
  state_id: string;
  value: boolean;
  [k: string]: unknown;
}
export interface StoryImageCrop {
  height: number;
  width: number;
  x: number;
  y: number;
  [k: string]: unknown;
}
export interface Server_10323 {
  characters: Server_176;
  conversations: Server_176;
  embedded_states: Server_9835;
  states: Server_176;
  [k: string]: unknown;
}
export interface StoryState {
  version_id?: Server_95;
  version_key?: Server_95;
  unavailable?: Server_516;
  is_boolean?: Server_516;
  template_id?: Server_95;
  description: string;
  heritage?: Server_9835;
  id: string;
  intermediates?: Server_9835;
  meta?: MetaStateDefinition;
  name: string;
  revision_id?: Server_95;
  start_value_id: string;
  state_values: Server_10772;
  [k: string]: unknown;
}
export interface MetaStateDefinition {
  leading_inputs?: Server_15224;
  cells: Server_15227;
  column_state_id: string;
  column_value_ids: Server_176;
  outputs: Server_15230;
  row_state_id: string;
  row_value_ids: Server_176;
  unknown_value_id: string;
  [k: string]: unknown;
}
export interface MetaStateInput {
  state_id: string;
  value_ids: Server_176;
  [k: string]: unknown;
}
export interface MetaStateCell {
  leading_value_ids?: Server_14553;
  column_value_id: Server_517;
  output_value_id: string;
  row_value_id: Server_517;
  [k: string]: unknown;
}
export interface MetaStateOutput {
  color: string;
  value_id: string;
  [k: string]: unknown;
}
export interface StateValue {
  unavailable?: Server_516;
  key?: Server_95;
  rename_scope?: Server_15236;
  id: string;
  name: string;
  numeric_value?: Server_622;
  [k: string]: unknown;
}
export interface RecordVersion {
  version_id: string;
  version_key: string;
  [k: string]: unknown;
}
export interface Server_10797ByKey {
  [k: string]: StoryImageRecord;
}
export interface Server_11019 {
  effects: Server_10965;
  options: Server_15471;
  prompt: string;
  character_actions?: Server_10912;
  initial_values?: Server_11004;
  [k: string]: unknown;
}
export interface Server_10963 {
  state_id: string;
  value: number;
  [k: string]: unknown;
}
export interface Server_15469 {
  effects: Server_15414;
  label: string;
  link_id: string;
  character_actions?: Server_15362;
  requirement?: Server_15456;
  [k: string]: unknown;
}
export interface Server_15412 {
  state_id: string;
  value: number;
  [k: string]: unknown;
}
export interface Server_15360 {
  consequence_id: string;
  reason: string;
  source: Server_15506;
  observer_id: string;
  subject_id: string;
  regard_delta?: Server_622;
  regard_limit?: Server_622;
  once_per_story?: Server_516;
  characteristics?: Partial;
  establish?: Server_516;
  orientation?: Server_9446;
  significance?: Server_622;
  [k: string]: unknown;
}
export interface Server_15506 {
  id: string;
  kind: Server_9861;
  [k: string]: unknown;
}
export interface Partial {
  honesty?: Server_622;
  competence?: Server_622;
  appearance?: Server_622;
  normality?: Server_622;
  intelligence?: Server_622;
  dedication?: Server_622;
  [k: string]: unknown;
}
export interface Server_15456 {
  condition_id: string;
  exit_id: string;
  [k: string]: unknown;
}
export interface Server_10910 {
  consequence_id: string;
  reason: string;
  source: Server_15540;
  observer_id: string;
  subject_id: string;
  regard_delta?: Server_622;
  regard_limit?: Server_622;
  once_per_story?: Server_516;
  characteristics?: Partial;
  establish?: Server_516;
  orientation?: Server_9446;
  significance?: Server_622;
  [k: string]: unknown;
}
export interface Server_15540 {
  id: string;
  kind: Server_9861;
  [k: string]: unknown;
}
export interface ChoiceIF {
  description?: Server_95;
  configuration: ChoiceConfigurationIF;
  created_at: string;
  deleted_at?: Server_95;
  id: string;
  name: string;
  repeat_mode: Server_10780;
  skip_mode: Server_10787;
  story_id: string;
  updated_at: string;
  [k: string]: unknown;
}
export interface ChoiceConfigurationIF {
  outcomes: Server_15548;
  prompt: string;
  prompt_image_id?: Server_95;
  responses: Server_15550;
  scenario_responses: Server_15552;
  scenarios: Server_15554;
  [k: string]: unknown;
}
export interface ChoiceOutcomeIF {
  gate_id: string;
  id: string;
  name: string;
  sort_order: number;
  text: string;
  [k: string]: unknown;
}
export interface ChoiceResponseIF {
  condition?: Server_10436;
  use_condition?: Server_516;
  default_outcome_id: Server_517;
  default_prompt: string;
  default_text: string;
  id: string;
  is_blocked_by_default: boolean;
  name: string;
  sort_order: number;
  [k: string]: unknown;
}
export interface Server_10436 {
  links: Server_10462;
  nodes: Server_10754;
  source_condition_id?: Server_95;
  source_output_id?: Server_95;
  source_condition_name?: Server_95;
  [k: string]: unknown;
}
export interface Server_10460 {
  id: string;
  source: string;
  source_handle: string;
  target: string;
  [k: string]: unknown;
}
export interface Server_10422 {
  branches: Server_10756;
  id: string;
  kind: Server_10033;
  name: string;
  position: Server_10757;
  unavailable?: Server_516;
  label_from_state?: Server_516;
  image_node?: Server_10759;
  include_other?: Server_516;
  output_mode?: Server_10072;
  predicate?: Server_10760;
  regard?: Server_10762;
  state_id?: Server_95;
  test_operator?: Server_10266;
  [k: string]: unknown;
}
export interface Server_10755 {
  id: string;
  label: string;
  enabled?: Server_516;
  unavailable?: Server_516;
  numeric_value?: Server_622;
  value?: Server_10282;
  [k: string]: unknown;
}
export interface Server_10757 {
  x: number;
  y: number;
  [k: string]: unknown;
}
export interface Server_10758 {
  byte_size: number;
  height: number;
  id: string;
  name: string;
  url: string;
  width: number;
  maturity_level?: Server_622;
  [k: string]: unknown;
}
export interface Server_10760 {
  id: string;
  key: string;
  kind: Server_10132;
  operator: Server_10161;
  value: Server_4800;
  [k: string]: unknown;
}
export interface Server_10762 {
  observer_id: string;
  subject_id: string;
  [k: string]: unknown;
}
export interface ChoiceScenarioResponseIF {
  id: string;
  is_blocked: boolean;
  is_default: boolean;
  outcome_id?: Server_95;
  outcome_text?: Server_95;
  response_id: string;
  response_prompt?: Server_95;
  scenario_id: string;
  [k: string]: unknown;
}
export interface ChoiceScenarioIF {
  description: string;
  disallow_repeated_responses: boolean;
  gate_id: string;
  id: string;
  image_id?: Server_95;
  is_default: boolean;
  is_on_return: boolean;
  is_response: boolean;
  name: string;
  prompt?: Server_95;
  sort_order: number;
  [k: string]: unknown;
}
export interface ConversationRecord {
  dependencies?: Server_10323;
  can_undo_layout?: Server_516;
  links: Server_10336;
  name: string;
  nodes: Server_10338;
  id: string;
  story_id: string;
  [k: string]: unknown;
}
export interface ConversationLink {
  one_way_source_handle?: Server_95;
  two_way?: Server_516;
  traversal?: Server_12278;
  once_key?: Server_95;
  id: string;
  source: string;
  source_handle?: Server_95;
  target: string;
  target_handle?: Server_95;
  [k: string]: unknown;
}
export interface ConversationNode {
  gate_spacing?: Server_622;
  created_at?: Server_95;
  meta_state?: Server_10341;
  state_change_mode?: Server_10344;
  state_change_state_id?: Server_95;
  state_change_value_ids?: Server_176;
  state_change_from?: Server_9164ByKey;
  state_changes?: Server_9235ByKey;
  character_actions?: Server_10346;
  chapter_id?: Server_95;
  conversation_id?: Server_95;
  part_id?: Server_95;
  character_id: Server_517;
  condition?: Server_10436;
  id: string;
  /**
   * Omitted on older nodes; treated as false.
   */
  isNarration?: false | true;
  image_node?: Server_10767;
  kind: Server_12647;
  position: Server_12655;
  text: string;
  [k: string]: unknown;
}
export interface Server_10339 {
  include_other?: Server_516;
  branch_value_ids?: Server_176;
  state: StoryState;
  inputs: Server_9835;
  [k: string]: unknown;
}
export interface Server_9164ByKey {
  [k: string]: Server_176;
}
export interface Server_9235ByKey {
  [k: string]: Server_29;
}
export interface CharacterActionConsequence {
  regard_delta?: Server_622;
  regard_limit?: Server_622;
  once_per_story?: Server_516;
  characteristics?: Partial1;
  consequence_id: string;
  establish?: Server_516;
  observer_id: string;
  orientation?: Server_9446;
  reason: string;
  significance?: Server_622;
  source: Server_10374;
  subject_id: string;
  [k: string]: unknown;
}
export interface Partial1 {
  honesty?: Server_622;
  competence?: Server_622;
  appearance?: Server_622;
  normality?: Server_622;
  intelligence?: Server_622;
  dedication?: Server_622;
  [k: string]: unknown;
}
export interface Server_10374 {
  id: string;
  kind: Server_9861;
  [k: string]: unknown;
}
export interface Server_12655 {
  x: number;
  y: number;
  [k: string]: unknown;
}
export interface Server_8771 {
  id: string;
  [k: string]: unknown;
}
export interface ValueBranch {
  brackets: Server_15556;
  value_id: string;
  [k: string]: unknown;
}
export interface ValueBracket {
  id: string;
  maximum: Server_1862;
  maximum_level_id?: Server_95;
  minimum: Server_1862;
  minimum_level_id?: Server_95;
  [k: string]: unknown;
}
export interface StorySectionGate {
  id: string;
  label: string;
  [k: string]: unknown;
}
export interface Server_11027 {
  x: number;
  y: number;
  [k: string]: unknown;
}
export interface Server_15210ConversationsByKey {
  [k: string]: SessionConversation;
}
export interface SessionConversation {
  complete?: Server_516;
  purged?: Server_516;
  name: string;
  characters: Server_14675;
  effects?: Server_14677;
  node_id: string;
  transcript: Server_10338;
  avatar_id?: Server_1027;
  traversed_links?: Server_176;
  used_once?: Server_176;
  [k: string]: unknown;
}
export interface Server_14674 {
  id: string;
  name: string;
  [k: string]: unknown;
}
export interface ConversationResultEffect {
  occurrence_id: string;
  state_changes: ConversationResultEffectStateChangesByKey;
  actions: Server_14801;
  [k: string]: unknown;
}
export interface ConversationResultEffectStateChangesByKey {
  [k: string]: Server_29;
}
export interface CharacterAction {
  id: string;
  occurrence_id: string;
  regard_delta?: Server_622;
  regard_limit?: Server_622;
  once_per_story?: Server_516;
  characteristics?: Partial1;
  consequence_id: string;
  establish?: Server_516;
  observer_id: string;
  orientation?: Server_9446;
  reason: string;
  significance?: Server_622;
  source: Server_10374;
  subject_id: string;
  [k: string]: unknown;
}
export interface ServerStateTypesControllerListRequest {
  query?: {
    story_id?: Server_95;
  };
}
export interface StateType {
  id: string;
  name: string;
  start_value_id: string;
  state_values: Server_10772;
  [k: string]: unknown;
}
export interface ServerStateTypesControllerSaveRequest {
  query?: {
    story_id?: Server_95;
  };
  body: {
    id: string;
    name: string;
    start_value_id: string;
    /**
     * @minItems 1
     */
    state_values: {
      unavailable?: boolean;
      id: string;
      key?: string;
      rename_scope?: "all" | "diverge";
      name: string;
      numeric_value?: number;
    }[];
  };
}
export interface ServerStateTypesControllerSaveResponse {
  id: string;
  name: string;
  start_value_id: string;
  state_values: Server_10772;
  [k: string]: unknown;
}
export interface ServerContentIndexControllerReadRequest {
  path: {
    story_id: string;
  };
}
export interface ContentCatalogEntry {
  id: string;
  updated_at?: Server_1027;
  node_id?: Server_95;
  conversation_id?: Server_95;
  version_id?: Server_95;
  version_key?: Server_95;
  title: string;
  chapter_id?: Server_95;
  image_id?: Server_95;
  header_image_id?: Server_95;
  parent_part_id?: Server_1027;
  reusable?: Server_516;
  content_kind?: Server_15930;
  content_type: Server_15945;
  context: string;
  editor_kind?: Server_95;
  section_id?: Server_95;
  [k: string]: unknown;
}
export interface ServerContentIndexControllerPagesRequest {
  path: {
    story_id: string;
  };
}
export interface ContentPageRecord {
  updated_at?: Server_95;
  graph_id: string;
  id: string;
  title: string;
  [k: string]: unknown;
}
export interface ServerContentIndexControllerAppearancesRequest {
  path: {
    story_id: string;
    chapter_id: string;
  };
}
export interface ChapterAppearance {
  context_id: Server_517;
  kind: Server_16259;
  name: string;
  [k: string]: unknown;
}
export interface ServerContentIndexControllerInfoRequest {
  path: {
    story_id: string;
    category: string;
    id: string;
  };
}
export interface ServerContentIndexControllerInfoResponse {
  description: string;
  title: string;
  usages: Server_16305;
  usage_summary?: Server_16307;
  [k: string]: unknown;
}
export interface ContentResourceUsage {
  detail?: Server_95;
  id: string;
  name: string;
  path: string;
  [k: string]: unknown;
}
export interface StateUsageSummary {
  count: number;
  kind: string;
  [k: string]: unknown;
}
export interface ServerContentIndexControllerMatchRequest {
  path: {
    story_id: string;
  };
  body: {
    query: string;
    mode?: "choices" | "conversations" | "graph" | "text";
    /**
     * @maxItems 2000
     */
    items: {
      id: string;
      value?: unknown;
      [k: string]: unknown;
    }[];
    [k: string]: unknown;
  };
}
export interface ServerContentIndexControllerMatchResponse {
  ids: Server_176;
  [k: string]: unknown;
}
export interface ServerContentIndexControllerSearchRequest {
  path: {
    story_id: string;
  };
  query: {
    /**
     * Unconstrained at the TypeScript boundary; see runtime validation in this operation’s contract trace.
     */
    query: {
      [k: string]: unknown;
    };
    /**
     * Unconstrained at the TypeScript boundary; see runtime validation in this operation’s contract trace.
     */
    offset: {
      [k: string]: unknown;
    };
    /**
     * Unconstrained at the TypeScript boundary; see runtime validation in this operation’s contract trace.
     */
    sort: {
      [k: string]: unknown;
    };
  };
}
export interface ServerContentIndexControllerSearchResponse {
  hits?: Server_16982;
  offset: number;
  page_size: number;
  results: Server_16985;
  total: number;
  [k: string]: unknown;
}
export interface ContentSearchHit {
  content_type: Server_15945;
  id: string;
  title: string;
  [k: string]: unknown;
}
export interface ContentSearchMatch {
  entry: ContentCatalogEntry;
  excerpts: Server_176;
  [k: string]: unknown;
}
export interface ServerConversationAiControllerGenerateRequest {
  path: {
    story_id: string;
  };
  body: {
    conversation: {
      links: {
        one_way_source_handle?: string;
        two_way?: boolean;
        id: string;
        source: string;
        target: string;
        source_handle?: string;
        target_handle?: string;
        traversal?: "normal" | "once" | "else";
        once_key?: string;
      }[];
      name: string;
      nodes: {
        gate_spacing?: number;
        created_at?: string;
        meta_state?: {
          state: Validator_5__Schema0;
          include_other?: boolean;
          branch_value_ids?: string[];
          /**
           * @minItems 2
           */
          inputs: Validator_5__Schema0[];
        } | null;
        state_change_mode?: "multiple" | "single";
        state_change_state_id?: string;
        state_change_value_ids?: string[];
        state_change_from?: {
          [k: string]: string[];
        };
        state_changes?: {
          [k: string]: string | number;
        };
        character_actions?: {
          observer_id: string;
          subject_id: string;
          regard_delta?: number;
          regard_limit?: number;
          once_per_story?: boolean;
          characteristics?: {
            [k: string]: number;
          };
          consequence_id: string;
          establish?: boolean;
          orientation?: -1 | 0 | 1;
          reason?: string;
          significance?: number;
          source: {
            id: string;
            kind: "conversation" | "story";
          };
        }[];
        image_node?: {
          byte_size: number;
          height: number;
          id: string;
          maturity_level?: number;
          name: string;
          url: string;
          width: number;
          [k: string]: unknown;
        } | null;
        chapter_id?: string;
        conversation_id?: string;
        part_id?: string;
        character_id: string | null;
        condition?: {
          source_condition_id?: string;
          source_output_id?: string;
          source_condition_name?: string;
          links: {
            id: string;
            source: string;
            source_handle: string;
            target: string;
            [k: string]: unknown;
          }[];
          nodes: {
            branches: {
              enabled?: boolean;
              unavailable?: boolean;
              id: string;
              label: string;
              numeric_value?: number;
              value?: string | number | boolean;
              [k: string]: unknown;
            }[];
            unavailable?: boolean;
            label_from_state?: boolean;
            image_node?: {
              byte_size: number;
              height: number;
              id: string;
              maturity_level?: number;
              name: string;
              url: string;
              width: number;
              [k: string]: unknown;
            } | null;
            id: string;
            include_other?: boolean;
            kind:
              | "start"
              | "connector"
              | "predicate"
              | "state"
              | "regard"
              | "test"
              | "and"
              | "or"
              | "sum"
              | "exit";
            name: string;
            output_mode?: "gates" | "value";
            position: {
              x: number;
              y: number;
              [k: string]: unknown;
            };
            predicate?: {
              id: string;
              key: string;
              kind:
                | "subject"
                | "trait"
                | "skill"
                | "item_quality"
                | "tag"
                | "state";
              operator:
                | "="
                | "!="
                | ">"
                | ">="
                | "<"
                | "<="
                | "exists"
                | "!exists"
                | "earned";
              value: string | number | boolean;
              [k: string]: unknown;
            };
            regard?: {
              observer_id: string;
              subject_id: string;
              [k: string]: unknown;
            };
            state_id?: string;
            test_operator?: "=" | "!=" | ">" | ">=" | "<" | "<=";
            [k: string]: unknown;
          }[];
          [k: string]: unknown;
        };
        id: string;
        isNarration?: boolean;
        kind:
          | "avatar_branch"
          | "entry"
          | "statement"
          | "conversation"
          | "chapter"
          | "conversation_link"
          | "condition"
          | "result"
          | "regard_change"
          | "connector"
          | "once"
          | "else"
          | "end"
          | "exit";
        position: {
          x: number;
          y: number;
        };
        text: string;
      }[];
    };
    prompt: string;
    source_id: string;
  };
}
export interface Validator_5__Schema0 {
  unavailable?: boolean;
  is_boolean?: boolean;
  revision_id?: string;
  version_id?: string;
  version_key?: string;
  template_id?: string;
  /**
   * @minItems 2
   * @maxItems 2
   */
  heritage?: Validator_5__Schema0[];
  intermediates?: Validator_5__Schema0[];
  description: string;
  id: string;
  meta?: {
    leading_inputs?: {
      state_id: string;
      value_ids: string[];
    }[];
    cells: {
      leading_value_ids?: (string | null)[];
      column_value_id: string | null;
      output_value_id: string;
      row_value_id: string | null;
    }[];
    column_state_id: string;
    column_value_ids: string[];
    /**
     * @minItems 1
     */
    outputs: {
      color: string;
      value_id: string;
    }[];
    row_state_id: string;
    row_value_ids: string[];
    unknown_value_id: string;
  };
  name: string;
  start_value_id: string;
  /**
   * @minItems 1
   */
  state_values: {
    unavailable?: boolean;
    id: string;
    key?: string;
    rename_scope?: "all" | "diverge";
    name: string;
    numeric_value?: number;
  }[];
}
export interface ServerConversationAiControllerGenerateResponse {
  conversation: ConversationData;
  /**
   * Unconstrained at the TypeScript boundary; see runtime validation in this operation’s contract trace.
   */
  usage: {
    [k: string]: unknown;
  };
  [k: string]: unknown;
}
export interface ConversationData {
  links: Server_10336;
  name: string;
  nodes: Server_10338;
  [k: string]: unknown;
}
export interface ServerCharacterAiControllerGenerateRequest {
  path: {
    story_id: string;
  };
  body: {
    image_context_id?: string;
    /**
     * @maxItems 3
     */
    reference_image_ids?: string[];
    character: {
      color_index?: number | null;
      general_reputation?: {
        characteristics: {
          [k: string]: number;
        };
        regard: number;
        stability: number;
      } | null;
      objective_qualities?: {
        [k: string]: boolean;
      };
      abilities?: {
        id: string;
        name: string;
        value: number;
      }[];
      death?: {
        age_at?: number;
        years_ago?: number;
        date?: string;
        cause?: string;
        murdered_by?: string;
        notes?: string;
      } | null;
      age?: number | null;
      age_mode?: "numeric" | "birthdate";
      birthdate?: string | null;
      birthplace?: string;
      current_place?: string;
      gender?: string;
      health_notes?: string;
      profession?: string;
      rank?: string;
      social_status?: string;
      special_bio?: {
        [k: string]: string;
      };
      background?:
        | {
            id: string;
            importance: number;
            name: string;
            value: string;
          }[]
        | null;
      description?: string;
      first_name?: string;
      last_name?: string;
      image_for_authors_only?: boolean;
      image_id?: string | null;
      image_ids?: string[];
      game_character?: boolean;
      is_avatar?: boolean;
      name?: string;
      regard?: {
        affinity: number;
        allegiance: number;
        trust: number;
      } | null;
      traits?: {
        body: number | null;
        mind: number | null;
        speed: number | null;
        status: number | null;
        will: number | null;
      } | null;
    };
    image_only?: boolean;
    generate_image?: boolean;
    override_existing?: boolean;
    prompt: string;
    /**
     * @maxItems 3
     */
    reference_images?: string[];
  };
}
export interface CharacterGenerateResult {
  character: CharacterData;
  image?: StoryGeneratedImage;
  image_record?: ImageInputRecord;
  usage: AiGenerationUsage;
  [k: string]: unknown;
}
export interface CharacterData {
  color_index?: Server_11724;
  first_name?: Server_95;
  last_name?: Server_95;
  general_reputation?: Server_19102;
  objective_qualities?: Partial2;
  game_character?: Server_516;
  is_avatar?: Server_516;
  abilities: Server_19114;
  background?: Server_19205;
  description: string;
  image_for_authors_only: boolean;
  image_id: Server_517;
  image_ids?: Server_176;
  name: string;
  regard: Server_19293;
  traits: Server_19299;
  death?: Server_19306;
  age?: Server_11724;
  age_mode?: Server_18769;
  birthdate?: Server_1027;
  birthplace?: Server_95;
  current_place?: Server_95;
  gender?: Server_95;
  health_notes?: Server_95;
  profession?: Server_95;
  rank?: Server_95;
  social_status?: Server_95;
  special_bio?: Server_11321;
  [k: string]: unknown;
}
export interface Appraisal {
  characteristics: Partial1;
  regard: number;
  stability: number;
  [k: string]: unknown;
}
export interface Partial2 {
  honesty?: Server_516;
  competence?: Server_516;
  appearance?: Server_516;
  normality?: Server_516;
  intelligence?: Server_516;
  dedication?: Server_516;
  [k: string]: unknown;
}
export interface CharacterAbility {
  id: string;
  name: string;
  value: number;
  [k: string]: unknown;
}
export interface CharacterQuality {
  id: string;
  importance: number;
  name: string;
  value: string;
  [k: string]: unknown;
}
export interface CharacterRegard {
  affinity: number;
  allegiance: number;
  trust: number;
  [k: string]: unknown;
}
export interface CharacterTraits {
  body: Server_1862;
  mind: Server_1862;
  speed: Server_1862;
  status: Server_1862;
  will: Server_1862;
  [k: string]: unknown;
}
export interface CharacterDeath {
  age_at?: Server_622;
  years_ago?: Server_622;
  date?: Server_95;
  cause?: Server_95;
  murdered_by?: Server_95;
  notes?: Server_95;
  [k: string]: unknown;
}
export interface StoryGeneratedImage {
  data_url: string;
  height: number;
  name: string;
  usage: AiGenerationUsage;
  width: number;
  [k: string]: unknown;
}
export interface AiGenerationUsage {
  charged_credits: number;
  input_tokens: number;
  output_tokens: number;
  remaining_credits: number;
  total_tokens: number;
  unlimited: boolean;
  [k: string]: unknown;
}
export interface ImageInputRecord {
  usage?: AiGenerationUsage;
  filename?: Server_95;
  origin?: Server_19879;
  appearance?: ImageAppearance;
  source_height: number;
  source_url: string;
  source_width: number;
  story_id: Server_517;
  maturity_level?: Server_622;
  byte_size: number;
  height: number;
  id: string;
  name: string;
  url: string;
  width: number;
  version_id?: Server_95;
  version_key?: Server_95;
  [k: string]: unknown;
}
export interface ImageAppearance {
  crop: boolean;
  crop_bottom: number;
  crop_left: number;
  crop_right: number;
  crop_top: number;
  fill: boolean;
  fill_color: string;
  fit?: Server_19885;
  height: number;
  max_height?: Server_622;
  horizontal?: Server_19893;
  stroke: boolean;
  stroke_color: string;
  stroke_width: number;
  vertical?: Server_19899;
  width: number;
  [k: string]: unknown;
}
export interface Server_19870 {
  character: Server_19900;
  image?: Server_19860;
  image_record?: ImageInputRecord;
  /**
   * Unconstrained at the TypeScript boundary; see runtime validation in this operation’s contract trace.
   */
  usage: {
    [k: string]: unknown;
  };
  [k: string]: unknown;
}
export interface Server_19900 {
  color_index?: Server_11724;
  general_reputation?: Server_19102;
  objective_qualities?: Partial3;
  abilities: Server_18603;
  death?: Server_18724;
  age?: Server_11724;
  age_mode?: Server_18769;
  birthdate?: Server_1027;
  birthplace?: Server_95;
  current_place?: Server_95;
  gender?: Server_95;
  health_notes?: Server_95;
  profession?: Server_95;
  rank?: Server_95;
  social_status?: Server_95;
  special_bio?: Server_11321;
  background?: Server_18936;
  first_name?: Server_95;
  last_name?: Server_95;
  image_for_authors_only: boolean;
  image_id: Server_517;
  image_ids?: Server_176;
  game_character?: Server_516;
  is_avatar?: Server_516;
  regard: Server_19021;
  traits: Server_19080;
  name: string;
  description: string;
  [k: string]: unknown;
}
export interface Partial3 {
  honesty?: Server_516;
  competence?: Server_516;
  appearance?: Server_516;
  normality?: Server_516;
  intelligence?: Server_516;
  dedication?: Server_516;
  [k: string]: unknown;
}
export interface Server_18601 {
  id: string;
  name: string;
  value: number;
  [k: string]: unknown;
}
export interface Server_18711 {
  age_at?: Server_622;
  years_ago?: Server_622;
  date?: Server_95;
  cause?: Server_95;
  murdered_by?: Server_95;
  notes?: Server_95;
  [k: string]: unknown;
}
export interface Server_18921 {
  id: string;
  importance: number;
  name: string;
  value: string;
  [k: string]: unknown;
}
export interface Server_19019 {
  affinity: number;
  allegiance: number;
  trust: number;
  [k: string]: unknown;
}
export interface Server_19078 {
  body: Server_1862;
  mind: Server_1862;
  speed: Server_1862;
  status: Server_1862;
  will: Server_1862;
  [k: string]: unknown;
}
export interface Server_19860 {
  data_url: string;
  height: number;
  name: string;
  /**
   * Unconstrained at the TypeScript boundary; see runtime validation in this operation’s contract trace.
   */
  usage: {
    [k: string]: unknown;
  };
  width: number;
  [k: string]: unknown;
}
export interface ServerStagingAssistControllerGenerateRequest {
  path: {
    story_id: string;
  };
  body: {
    action: "check_flow" | "feedback" | "add_content";
    board_id: string;
    document: {
      story_id: string;
      [k: string]: unknown;
    };
    request: string;
    [k: string]: unknown;
  };
}
export interface ServerStagingAssistControllerGenerateResponse {
  proposal: Server_21150;
  /**
   * Unconstrained at the TypeScript boundary; see runtime validation in this operation’s contract trace.
   */
  usage: {
    [k: string]: unknown;
  };
  [k: string]: unknown;
}
export interface Server_21150 {
  advice: string;
  facts: Server_21182;
  flows: Server_21216;
  [k: string]: unknown;
}
export interface Server_21180 {
  description: string;
  title: string;
  [k: string]: unknown;
}
export interface Server_21214 {
  blocks: Server_21270;
  title: string;
  [k: string]: unknown;
}
export interface Server_21268 {
  description: string;
  kind: Server_21251;
  options: Server_21294;
  title: string;
  [k: string]: unknown;
}
export interface Server_21292 {
  description: string;
  label: string;
  target_flow: Server_1862;
  [k: string]: unknown;
}
export interface ServerAssistControllerGenerateRequest {
  path: {
    story_id: string;
  };
  body: {
    /**
     * @maxItems 12
     */
    branches?: {
      count: 2 | 3 | 4;
      type: "start" | "middle" | "end";
      kind: string;
    }[];
    /**
     * @minItems 1
     * @maxItems 1
     */
    selected_ids: string[];
    position: {
      x: number;
      y: number;
      [k: string]: unknown;
    };
    request: string;
    tone: string;
    min_sections: number;
    max_sections: number;
    content_size: "short" | "medium" | "long";
  };
}
export interface ServerAssistControllerGenerateResponse {
  usage: AiGenerationUsage;
  draft_id: string;
  sections: Server_21656;
  links: Server_21658;
  [k: string]: unknown;
}
export interface Server_21655 {
  key: string;
  title: string;
  content: string;
  [k: string]: unknown;
}
export interface Server_21657 {
  source: string;
  target: string;
  prompt_title: string;
  prompt_subtitle: string;
  transition?: Server_21660;
  [k: string]: unknown;
}
export interface ServerAssistControllerApplyRequest {
  path: {
    story_id: string;
  };
  body: {
    draft_id: string;
    [k: string]: unknown;
  };
}
export interface ServerAssistControllerApplyResponse {
  dependencies?: Server_10323;
  created_section_id?: Server_95;
  play?: StoryPlayContext;
  blocks: Server_8736;
  links: Server_11077;
  version_id?: Server_95;
  version_key?: Server_95;
  [k: string]: unknown;
}
export interface StoryPlayContext {
  conditions: StoryPlayContextConditionsByKey;
  initial_values: PlayValues;
  states?: Server_11053ByKey;
  [k: string]: unknown;
}
export interface StoryPlayContextConditionsByKey {
  [k: string]: Server_10436;
}
export interface PlayValues {
  [k: string]: Server_29;
}
export interface Server_11053ByKey {
  [k: string]: StoryState;
}
export interface StorySectionLinkRecord {
  prompt_image?: Server_10767;
  id: string;
  source: string;
  source_handle?: Server_95;
  target: string;
  target_handle?: Server_95;
  two_way?: Server_516;
  response_duration?: Server_622;
  response_text?: Server_1027;
  response_transitional?: Server_516;
  transition?: Server_11179;
  prompt_title?: Server_1027;
  prompt_subtitle?: Server_1027;
  prompt_image_id?: Server_1027;
  [k: string]: unknown;
}
export interface ServerConditionsControllerReadRequest {
  path: {
    story_id: string;
    section_id: string;
  };
}
export interface ServerConditionsControllerReadResponse {
  groups: Server_23463;
  id: string;
  subject_kind: Server_23395;
  version_id?: Server_95;
  version_key?: Server_95;
  graph?: Server_23346;
  dependencies: Server_10323;
  [k: string]: unknown;
}
export interface Server_23461 {
  id: string;
  match_mode: Server_23446;
  parent_id: Server_517;
  predicates: Server_23511;
  [k: string]: unknown;
}
export interface Server_23509 {
  id: string;
  key: string;
  kind: Server_10132;
  operator: Server_10161;
  value: Server_4800;
  [k: string]: unknown;
}
export interface Server_23346 {
  links: Server_23538;
  nodes: Server_23830;
  source_condition_id?: Server_95;
  source_output_id?: Server_95;
  source_condition_name?: Server_95;
  [k: string]: unknown;
}
export interface Server_23536 {
  id: string;
  source: string;
  source_handle: string;
  target: string;
  [k: string]: unknown;
}
export interface Server_23332 {
  branches: Server_23832;
  id: string;
  kind: Server_10033;
  name: string;
  position: Server_23833;
  unavailable?: Server_516;
  label_from_state?: Server_516;
  image_node?: Server_23835;
  include_other?: Server_516;
  output_mode?: Server_10072;
  predicate?: Server_23836;
  regard?: Server_23838;
  state_id?: Server_95;
  test_operator?: Server_10266;
  [k: string]: unknown;
}
export interface Server_23831 {
  id: string;
  label: string;
  enabled?: Server_516;
  unavailable?: Server_516;
  numeric_value?: Server_622;
  value?: Server_10282;
  [k: string]: unknown;
}
export interface Server_23833 {
  x: number;
  y: number;
  [k: string]: unknown;
}
export interface Server_23834 {
  byte_size: number;
  height: number;
  id: string;
  name: string;
  url: string;
  width: number;
  maturity_level?: Server_622;
  [k: string]: unknown;
}
export interface Server_23836 {
  id: string;
  key: string;
  kind: Server_10132;
  operator: Server_10161;
  value: Server_4800;
  [k: string]: unknown;
}
export interface Server_23838 {
  observer_id: string;
  subject_id: string;
  [k: string]: unknown;
}
export interface ServerConditionsControllerRemoveRequest {
  path: {
    story_id: string;
    section_id: string;
  };
}
export interface ServerConditionsControllerRemoveResponse {
  /**
   * Unconstrained at the TypeScript boundary; see runtime validation in this operation’s contract trace.
   */
  id: {
    [k: string]: unknown;
  };
  [k: string]: unknown;
}
export interface ServerConditionsControllerSaveRequest {
  path: {
    story_id: string;
    section_id: string;
  };
  body: {
    version_id?: string;
    version_key?: string;
    graph?: {
      source_condition_id?: string;
      source_output_id?: string;
      source_condition_name?: string;
      links: {
        id: string;
        source: string;
        source_handle: string;
        target: string;
        [k: string]: unknown;
      }[];
      nodes: {
        branches: {
          enabled?: boolean;
          unavailable?: boolean;
          id: string;
          label: string;
          numeric_value?: number;
          value?: string | number | boolean;
          [k: string]: unknown;
        }[];
        unavailable?: boolean;
        label_from_state?: boolean;
        image_node?: {
          byte_size: number;
          height: number;
          id: string;
          maturity_level?: number;
          name: string;
          url: string;
          width: number;
          [k: string]: unknown;
        } | null;
        id: string;
        include_other?: boolean;
        kind:
          | "start"
          | "connector"
          | "predicate"
          | "state"
          | "regard"
          | "test"
          | "and"
          | "or"
          | "sum"
          | "exit";
        name: string;
        output_mode?: "gates" | "value";
        position: {
          x: number;
          y: number;
          [k: string]: unknown;
        };
        predicate?: {
          id: string;
          key: string;
          kind:
            "subject" | "trait" | "skill" | "item_quality" | "tag" | "state";
          operator:
            | "="
            | "!="
            | ">"
            | ">="
            | "<"
            | "<="
            | "exists"
            | "!exists"
            | "earned";
          value: string | number | boolean;
          [k: string]: unknown;
        };
        regard?: {
          observer_id: string;
          subject_id: string;
          [k: string]: unknown;
        };
        state_id?: string;
        test_operator?: "=" | "!=" | ">" | ">=" | "<" | "<=";
        [k: string]: unknown;
      }[];
      [k: string]: unknown;
    };
    groups: {
      id: string;
      match_mode: "and" | "or";
      parent_id: string | null;
      predicates: {
        id: string;
        key: string;
        kind: "subject" | "trait" | "skill" | "item_quality" | "tag" | "state";
        operator:
          | "="
          | "!="
          | ">"
          | ">="
          | "<"
          | "<="
          | "exists"
          | "!exists"
          | "earned";
        value: string | number | boolean;
        [k: string]: unknown;
      }[];
      [k: string]: unknown;
    }[];
    id: string;
    subject_kind: ("achievement" | "item" | "role" | "state") | null;
    [k: string]: unknown;
  };
}
export interface ServerConditionsControllerSaveResponse {
  groups: Server_23463;
  id: string;
  subject_kind: Server_23395;
  version_id?: Server_95;
  version_key?: Server_95;
  graph?: Server_23346;
  dependencies: Server_10323;
  [k: string]: unknown;
}
export interface ServerConditionsControllerUsagesRequest {
  path: {
    story_id: string;
    section_id: string;
  };
}
export interface ConditionUsage {
  node_id?: Server_95;
  response_id?: Server_95;
  context_id: string;
  detail: string;
  id: string;
  kind: Server_16501;
  name: string;
  [k: string]: unknown;
}
export interface ServerRelationshipsControllerReadRequest {
  path: {
    story_id: string;
  };
}
export interface ServerRelationshipsControllerReadResponse {
  characters: Server_11932;
  relationships: Server_5061;
  reputations: Server_5061;
  /**
   * Unconstrained at the TypeScript boundary; see runtime validation in this operation’s contract trace.
   */
  avatar_ids?: {
    [k: string]: unknown;
  };
  configuration?: Server_11890;
  /**
   * Unconstrained at the TypeScript boundary; see runtime validation in this operation’s contract trace.
   */
  notes: {
    [k: string]: unknown;
  };
  [k: string]: unknown;
}
export interface Server_11931 {
  id: string;
  name: string;
  color_index?: Server_11724;
  first_name?: Server_95;
  last_name?: Server_95;
  image_id?: Server_1027;
  [k: string]: unknown;
}
export interface Server_11890 {
  reciprocal_reputation: boolean;
  include_qualities: boolean;
  individual_avatar_presets: boolean;
  use_reputations: boolean;
  allow_strangers: boolean;
  avatars_aware: boolean;
  [k: string]: unknown;
}
export interface ServerRelationshipsControllerConfigurationRequest {
  path: {
    story_id: string;
  };
}
export interface ServerRelationshipsControllerConfigurationResponse {
  configuration: Server_11890;
  /**
   * Unconstrained at the TypeScript boundary; see runtime validation in this operation’s contract trace.
   */
  avatar_ids: {
    [k: string]: unknown;
  };
  [k: string]: unknown;
}
export interface ServerRelationshipsControllerSaveConfigurationRequest {
  path: {
    story_id: string;
  };
  body: {
    reciprocal_reputation?: boolean;
    include_qualities: boolean;
    individual_avatar_presets: boolean;
    use_reputations: boolean;
    allow_strangers: boolean;
    avatars_aware: boolean;
  };
}
export interface ServerRelationshipsControllerSaveConfigurationResponse {
  reciprocal_reputation: boolean;
  include_qualities: boolean;
  individual_avatar_presets: boolean;
  use_reputations: boolean;
  allow_strangers: boolean;
  avatars_aware: boolean;
  [k: string]: unknown;
}
export interface ServerRelationshipsControllerReputationRequest {
  path: {
    story_id: string;
    subject_id: string;
  };
  body: {
    appraisal: {
      characteristics: {
        [k: string]: number;
      };
      regard: number;
      stability: number;
    } | null;
    [k: string]: unknown;
  };
}
export interface ServerRelationshipsControllerReputationResponse {
  appraisal: Server_25139;
  subject_id: string;
  [k: string]: unknown;
}
export interface Server_25137 {
  characteristics: Partial;
  regard: number;
  stability: number;
  [k: string]: unknown;
}
export interface ServerRelationshipsControllerBehaviorRequest {
  path: {
    story_id: string;
    observer_id: string;
    subject_id: string;
  };
  body: {
    behavior_regard: number | null;
    [k: string]: unknown;
  };
}
export interface ServerRelationshipsControllerBehaviorResponse {
  observer_id: string;
  subject_id: string;
  behavior_regard: Server_1862;
  [k: string]: unknown;
}
export interface ServerRelationshipsControllerNotesRequest {
  path: {
    story_id: string;
    observer_id: string;
    subject_id: string;
  };
  body: {
    notes: string;
    [k: string]: unknown;
  };
}
export interface ServerRelationshipsControllerNotesResponse {
  observer_id: string;
  subject_id: string;
  notes: string;
  [k: string]: unknown;
}
export interface ServerRelationshipsControllerSaveRequest {
  path: {
    story_id: string;
    observer_id: string;
    subject_id: string;
  };
  body:
    | {
        appraisal: null;
        mode: "default";
      }
    | {
        appraisal: null;
        mode: "stranger";
      }
    | {
        appraisal: {
          characteristics: {
            [k: string]: number;
          };
          regard: number;
          stability: number;
        };
        mode: "custom";
      };
}
export interface Server_25634 {
  /**
   * Unconstrained at the TypeScript boundary; see runtime validation in this operation’s contract trace.
   */
  behavior_regard?: {
    [k: string]: unknown;
  };
  implicit_default?: Server_516;
  observer_id: string;
  subject_id: string;
  appraisal: null;
  mode: "default";
  [k: string]: unknown;
}
export interface Server_25635 {
  /**
   * Unconstrained at the TypeScript boundary; see runtime validation in this operation’s contract trace.
   */
  behavior_regard?: {
    [k: string]: unknown;
  };
  implicit_default?: Server_516;
  observer_id: string;
  subject_id: string;
  appraisal: null;
  mode: "stranger";
  [k: string]: unknown;
}
export interface Server_25636 {
  /**
   * Unconstrained at the TypeScript boundary; see runtime validation in this operation’s contract trace.
   */
  behavior_regard?: {
    [k: string]: unknown;
  };
  implicit_default?: Server_516;
  observer_id: string;
  subject_id: string;
  appraisal: Server_25544;
  mode: "custom";
  [k: string]: unknown;
}
export interface Server_25544 {
  characteristics: Partial;
  regard: number;
  stability: number;
  [k: string]: unknown;
}
export interface ServerCharactersControllerListRequest {
  path: {
    story_id: string;
  };
  query?: {
    is_avatar?: Server_95;
  };
}
export interface CharacterRecord {
  id: string;
  story_id: string;
  color_index?: StoryServer_90;
  first_name?: StoryServer_91;
  last_name?: StoryServer_91;
  general_reputation?: StoryServer_94;
  objective_qualities?: Partial5;
  game_character?: StoryServer_128;
  is_avatar?: StoryServer_128;
  abilities: StoryServer_130;
  background?: StoryServer_134;
  description: string;
  image_for_authors_only: boolean;
  image_id: StoryServer_135;
  image_ids?: StoryServer_136;
  name: string;
  regard: StoryServer_139;
  traits: StoryServer_141;
  death?: StoryServer_144;
  age?: StoryServer_90;
  age_mode?: StoryServer_150;
  birthdate?: StoryServer_151;
  birthplace?: StoryServer_91;
  current_place?: StoryServer_91;
  gender?: StoryServer_91;
  health_notes?: StoryServer_91;
  profession?: StoryServer_91;
  rank?: StoryServer_91;
  social_status?: StoryServer_91;
  special_bio?: StoryServer_154;
  [k: string]: unknown;
}
export interface Appraisal1 {
  characteristics: Partial4;
  regard: number;
  stability: number;
  [k: string]: unknown;
}
export interface Partial4 {
  honesty?: StoryServer_122;
  competence?: StoryServer_122;
  appearance?: StoryServer_122;
  normality?: StoryServer_122;
  intelligence?: StoryServer_122;
  dedication?: StoryServer_122;
  [k: string]: unknown;
}
export interface Partial5 {
  honesty?: StoryServer_128;
  competence?: StoryServer_128;
  appearance?: StoryServer_128;
  normality?: StoryServer_128;
  intelligence?: StoryServer_128;
  dedication?: StoryServer_128;
  [k: string]: unknown;
}
export interface CharacterAbility1 {
  id: string;
  name: string;
  value: number;
  [k: string]: unknown;
}
export interface CharacterQuality1 {
  id: string;
  importance: number;
  name: string;
  value: string;
  [k: string]: unknown;
}
export interface CharacterRegard1 {
  affinity: number;
  allegiance: number;
  trust: number;
  [k: string]: unknown;
}
export interface CharacterTraits1 {
  body: StoryServer_89;
  mind: StoryServer_89;
  speed: StoryServer_89;
  status: StoryServer_89;
  will: StoryServer_89;
  [k: string]: unknown;
}
export interface CharacterDeath1 {
  age_at?: StoryServer_122;
  years_ago?: StoryServer_122;
  date?: StoryServer_91;
  cause?: StoryServer_91;
  murdered_by?: StoryServer_91;
  notes?: StoryServer_91;
  [k: string]: unknown;
}
export interface ServerCharactersControllerCreateRequest {
  path: {
    story_id: string;
  };
  body: {
    color_index?: number | null;
    general_reputation?: {
      characteristics: {
        [k: string]: number;
      };
      regard: number;
      stability: number;
    } | null;
    objective_qualities?: {
      [k: string]: boolean;
    };
    abilities?: {
      id: string;
      name: string;
      value: number;
    }[];
    death?: {
      age_at?: number;
      years_ago?: number;
      date?: string;
      cause?: string;
      murdered_by?: string;
      notes?: string;
    } | null;
    age?: number | null;
    age_mode?: "numeric" | "birthdate";
    birthdate?: string | null;
    birthplace?: string;
    current_place?: string;
    gender?: string;
    health_notes?: string;
    profession?: string;
    rank?: string;
    social_status?: string;
    special_bio?: {
      [k: string]: string;
    };
    background?:
      | {
          id: string;
          importance: number;
          name: string;
          value: string;
        }[]
      | null;
    description: string;
    first_name?: string;
    last_name?: string;
    image_for_authors_only?: boolean;
    image_id: string | null;
    image_ids?: string[];
    game_character?: boolean;
    is_avatar?: boolean;
    name: string;
    regard: {
      affinity: number;
      allegiance: number;
      trust: number;
    } | null;
    traits: {
      body: number | null;
      mind: number | null;
      speed: number | null;
      status: number | null;
      will: number | null;
    } | null;
  };
}
export interface ServerCharactersControllerCreateResponse {
  /**
   * Unconstrained at the TypeScript boundary; see runtime validation in this operation’s contract trace.
   */
  general_reputation?: {
    [k: string]: unknown;
  };
  first_name?: Server_95;
  last_name?: Server_95;
  /**
   * Unconstrained at the TypeScript boundary; see runtime validation in this operation’s contract trace.
   */
  [k: string]:
    | {
        [k: string]: unknown;
      }
    | Server_95
    | undefined;
}
export interface ServerCharactersControllerReadRequest {
  path: {
    story_id: string;
    character_id: string;
  };
}
export interface ServerCharactersControllerReadResponse {
  /**
   * Unconstrained at the TypeScript boundary; see runtime validation in this operation’s contract trace.
   */
  general_reputation?: {
    [k: string]: unknown;
  };
  first_name?: Server_95;
  last_name?: Server_95;
  /**
   * Unconstrained at the TypeScript boundary; see runtime validation in this operation’s contract trace.
   */
  [k: string]:
    | {
        [k: string]: unknown;
      }
    | Server_95
    | undefined;
}
export interface ServerCharactersControllerSaveRequest {
  path: {
    story_id: string;
    character_id: string;
  };
  body: {
    color_index?: number | null;
    general_reputation?: {
      characteristics: {
        [k: string]: number;
      };
      regard: number;
      stability: number;
    } | null;
    objective_qualities?: {
      [k: string]: boolean;
    };
    abilities?: {
      id: string;
      name: string;
      value: number;
    }[];
    death?: {
      age_at?: number;
      years_ago?: number;
      date?: string;
      cause?: string;
      murdered_by?: string;
      notes?: string;
    } | null;
    age?: number | null;
    age_mode?: "numeric" | "birthdate";
    birthdate?: string | null;
    birthplace?: string;
    current_place?: string;
    gender?: string;
    health_notes?: string;
    profession?: string;
    rank?: string;
    social_status?: string;
    special_bio?: {
      [k: string]: string;
    };
    background?:
      | {
          id: string;
          importance: number;
          name: string;
          value: string;
        }[]
      | null;
    description: string;
    first_name?: string;
    last_name?: string;
    image_for_authors_only?: boolean;
    image_id: string | null;
    image_ids?: string[];
    game_character?: boolean;
    is_avatar?: boolean;
    name: string;
    regard: {
      affinity: number;
      allegiance: number;
      trust: number;
    } | null;
    traits: {
      body: number | null;
      mind: number | null;
      speed: number | null;
      status: number | null;
      will: number | null;
    } | null;
  };
}
export interface ServerCharactersControllerSaveResponse {
  /**
   * Unconstrained at the TypeScript boundary; see runtime validation in this operation’s contract trace.
   */
  general_reputation?: {
    [k: string]: unknown;
  };
  first_name?: Server_95;
  last_name?: Server_95;
  /**
   * Unconstrained at the TypeScript boundary; see runtime validation in this operation’s contract trace.
   */
  [k: string]:
    | {
        [k: string]: unknown;
      }
    | Server_95
    | undefined;
}
export interface ServerCharactersControllerRemoveRequest {
  path: {
    story_id: string;
    character_id: string;
  };
}
export interface ServerCharactersControllerRemoveResponse {
  id: string;
  [k: string]: unknown;
}
export interface ServerCharactersControllerConvertRequest {
  path: {
    story_id: string;
    character_id: string;
  };
  body: {
    is_avatar: boolean;
    [k: string]: unknown;
  };
}
export interface ServerCharactersControllerConvertResponse {
  /**
   * Unconstrained at the TypeScript boundary; see runtime validation in this operation’s contract trace.
   */
  general_reputation?: {
    [k: string]: unknown;
  };
  first_name?: Server_95;
  last_name?: Server_95;
  /**
   * Unconstrained at the TypeScript boundary; see runtime validation in this operation’s contract trace.
   */
  [k: string]:
    | {
        [k: string]: unknown;
      }
    | Server_95
    | undefined;
}
export interface ServerConversationsControllerListRequest {
  path: {
    story_id: string;
  };
}
export interface ServerConversationsControllerCreateRequest {
  path: {
    story_id: string;
  };
  body: {
    links: {
      one_way_source_handle?: string;
      two_way?: boolean;
      id: string;
      source: string;
      target: string;
      source_handle?: string;
      target_handle?: string;
      traversal?: "normal" | "once" | "else";
      once_key?: string;
    }[];
    name: string;
    nodes: {
      gate_spacing?: number;
      created_at?: string;
      meta_state?: {
        state: Validator_20__Schema0;
        include_other?: boolean;
        branch_value_ids?: string[];
        /**
         * @minItems 2
         */
        inputs: Validator_20__Schema0[];
      } | null;
      state_change_mode?: "multiple" | "single";
      state_change_state_id?: string;
      state_change_value_ids?: string[];
      state_change_from?: {
        [k: string]: string[];
      };
      state_changes?: {
        [k: string]: string | number;
      };
      character_actions?: {
        observer_id: string;
        subject_id: string;
        regard_delta?: number;
        regard_limit?: number;
        once_per_story?: boolean;
        characteristics?: {
          [k: string]: number;
        };
        consequence_id: string;
        establish?: boolean;
        orientation?: -1 | 0 | 1;
        reason?: string;
        significance?: number;
        source: {
          id: string;
          kind: "conversation" | "story";
        };
      }[];
      image_node?: {
        byte_size: number;
        height: number;
        id: string;
        maturity_level?: number;
        name: string;
        url: string;
        width: number;
        [k: string]: unknown;
      } | null;
      chapter_id?: string;
      conversation_id?: string;
      part_id?: string;
      character_id: string | null;
      condition?: {
        source_condition_id?: string;
        source_output_id?: string;
        source_condition_name?: string;
        links: {
          id: string;
          source: string;
          source_handle: string;
          target: string;
          [k: string]: unknown;
        }[];
        nodes: {
          branches: {
            enabled?: boolean;
            unavailable?: boolean;
            id: string;
            label: string;
            numeric_value?: number;
            value?: string | number | boolean;
            [k: string]: unknown;
          }[];
          unavailable?: boolean;
          label_from_state?: boolean;
          image_node?: {
            byte_size: number;
            height: number;
            id: string;
            maturity_level?: number;
            name: string;
            url: string;
            width: number;
            [k: string]: unknown;
          } | null;
          id: string;
          include_other?: boolean;
          kind:
            | "start"
            | "connector"
            | "predicate"
            | "state"
            | "regard"
            | "test"
            | "and"
            | "or"
            | "sum"
            | "exit";
          name: string;
          output_mode?: "gates" | "value";
          position: {
            x: number;
            y: number;
            [k: string]: unknown;
          };
          predicate?: {
            id: string;
            key: string;
            kind:
              "subject" | "trait" | "skill" | "item_quality" | "tag" | "state";
            operator:
              | "="
              | "!="
              | ">"
              | ">="
              | "<"
              | "<="
              | "exists"
              | "!exists"
              | "earned";
            value: string | number | boolean;
            [k: string]: unknown;
          };
          regard?: {
            observer_id: string;
            subject_id: string;
            [k: string]: unknown;
          };
          state_id?: string;
          test_operator?: "=" | "!=" | ">" | ">=" | "<" | "<=";
          [k: string]: unknown;
        }[];
        [k: string]: unknown;
      };
      id: string;
      isNarration?: boolean;
      kind:
        | "avatar_branch"
        | "entry"
        | "statement"
        | "conversation"
        | "chapter"
        | "conversation_link"
        | "condition"
        | "result"
        | "regard_change"
        | "connector"
        | "once"
        | "else"
        | "end"
        | "exit";
      position: {
        x: number;
        y: number;
      };
      text: string;
    }[];
  };
}
export interface Validator_20__Schema0 {
  unavailable?: boolean;
  is_boolean?: boolean;
  revision_id?: string;
  version_id?: string;
  version_key?: string;
  template_id?: string;
  /**
   * @minItems 2
   * @maxItems 2
   */
  heritage?: Validator_20__Schema0[];
  intermediates?: Validator_20__Schema0[];
  description: string;
  id: string;
  meta?: {
    leading_inputs?: {
      state_id: string;
      value_ids: string[];
    }[];
    cells: {
      leading_value_ids?: (string | null)[];
      column_value_id: string | null;
      output_value_id: string;
      row_value_id: string | null;
    }[];
    column_state_id: string;
    column_value_ids: string[];
    /**
     * @minItems 1
     */
    outputs: {
      color: string;
      value_id: string;
    }[];
    row_state_id: string;
    row_value_ids: string[];
    unknown_value_id: string;
  };
  name: string;
  start_value_id: string;
  /**
   * @minItems 1
   */
  state_values: {
    unavailable?: boolean;
    id: string;
    key?: string;
    rename_scope?: "all" | "diverge";
    name: string;
    numeric_value?: number;
  }[];
}
export interface ServerConversationsControllerCreateResponse {
  links: Server_26093;
  name: string;
  nodes: Server_9800;
  id: string;
  story_id: string;
  dependencies: Server_26155;
  can_undo_layout?: Server_516;
  [k: string]: unknown;
}
export interface Server_26091 {
  id: string;
  source: string;
  target: string;
  one_way_source_handle?: Server_95;
  two_way?: Server_516;
  source_handle?: Server_95;
  target_handle?: Server_95;
  traversal?: Server_12264;
  once_key?: Server_95;
  [k: string]: unknown;
}
export interface Server_9798 {
  character_id: Server_517;
  id: string;
  kind: Server_9777;
  position: Server_9822;
  text: string;
  gate_spacing?: Server_622;
  created_at?: Server_95;
  meta_state?: Server_9058;
  state_change_mode?: Server_9091;
  state_change_state_id?: Server_95;
  state_change_value_ids?: Server_176;
  state_change_from?: Server_9164ByKey;
  state_changes?: Server_9235ByKey;
  character_actions?: Server_9494;
  image_node?: Server_9602;
  chapter_id?: Server_95;
  conversation_id?: Server_95;
  part_id?: Server_95;
  condition?: Server_9742;
  isNarration?: Server_516;
  [k: string]: unknown;
}
export interface Server_9822 {
  x: number;
  y: number;
  [k: string]: unknown;
}
export interface Server_9045 {
  state: StoryState;
  inputs: Server_9835;
  include_other?: Server_516;
  branch_value_ids?: Server_176;
  [k: string]: unknown;
}
export interface Server_9492 {
  consequence_id: string;
  reason: string;
  source: Server_9864;
  observer_id: string;
  subject_id: string;
  regard_delta?: Server_622;
  regard_limit?: Server_622;
  once_per_story?: Server_516;
  characteristics?: Partial;
  establish?: Server_516;
  orientation?: Server_9446;
  significance?: Server_622;
  [k: string]: unknown;
}
export interface Server_9864 {
  id: string;
  kind: Server_9861;
  [k: string]: unknown;
}
export interface Server_9589 {
  byte_size: number;
  height: number;
  id: string;
  name: string;
  url: string;
  width: number;
  maturity_level?: Server_622;
  [k: string]: unknown;
}
export interface Server_9742 {
  links: Server_9903;
  nodes: Server_10273;
  source_condition_id?: Server_95;
  source_output_id?: Server_95;
  source_condition_name?: Server_95;
  [k: string]: unknown;
}
export interface Server_9901 {
  id: string;
  source: string;
  source_handle: string;
  target: string;
  [k: string]: unknown;
}
export interface Server_9728 {
  branches: Server_10280;
  id: string;
  kind: Server_10033;
  name: string;
  position: Server_10281;
  unavailable?: Server_516;
  label_from_state?: Server_516;
  image_node?: Server_10284;
  include_other?: Server_516;
  output_mode?: Server_10072;
  predicate?: Server_10285;
  regard?: Server_10287;
  state_id?: Server_95;
  test_operator?: Server_10266;
  [k: string]: unknown;
}
export interface Server_10279 {
  id: string;
  label: string;
  enabled?: Server_516;
  unavailable?: Server_516;
  numeric_value?: Server_622;
  value?: Server_10282;
  [k: string]: unknown;
}
export interface Server_10281 {
  x: number;
  y: number;
  [k: string]: unknown;
}
export interface Server_10283 {
  byte_size: number;
  height: number;
  id: string;
  name: string;
  url: string;
  width: number;
  maturity_level?: Server_622;
  [k: string]: unknown;
}
export interface Server_10285 {
  id: string;
  key: string;
  kind: Server_10132;
  operator: Server_10161;
  value: Server_4800;
  [k: string]: unknown;
}
export interface Server_10287 {
  observer_id: string;
  subject_id: string;
  [k: string]: unknown;
}
export interface Server_26155 {
  characters: Server_176;
  conversations: Server_176;
  embedded_states: Server_9835;
  states: Server_176;
  [k: string]: unknown;
}
export interface ServerConversationsControllerPlayRequest {
  path: {
    story_id: string;
  };
  query?: {
    approved_at?: Server_95;
    catalog?: Server_95;
    conversation_id?: Server_95;
  };
}
export interface ServerConversationsControllerPlayResponse {
  identities?: Server_12198;
  configuration?: RelationshipConfiguration;
  avatar_ids?: Server_176;
  relationships?: Server_12203;
  reputations?: Server_12206;
  characters: Server_12209;
  conversations: Server_12210;
  [k: string]: unknown;
}
export interface ConversationIdentity {
  id: string;
  name: string;
  story_id: string;
  [k: string]: unknown;
}
export interface RelationshipConfiguration {
  reciprocal_reputation?: Server_516;
  include_qualities: boolean;
  individual_avatar_presets: boolean;
  use_reputations: boolean;
  allow_strangers: boolean;
  avatars_aware: boolean;
  [k: string]: unknown;
}
export interface Relationship {
  behavior_regard?: Server_11724;
  implicit_default?: Server_516;
  appraisal: Server_13040;
  mode: Server_13046;
  observer_id: string;
  subject_id: string;
  [k: string]: unknown;
}
export interface GeneralReputation {
  appraisal: Appraisal;
  subject_id: string;
  [k: string]: unknown;
}
export interface Server_12208 {
  first_name?: Server_95;
  id: string;
  name: string;
  [k: string]: unknown;
}
export interface ServerConversationsControllerReadRequest {
  path: {
    story_id: string;
    conversation_id: string;
  };
}
export interface ServerConversationsControllerReadResponse {
  links: Server_26093;
  name: string;
  nodes: Server_9800;
  id: string;
  story_id: string;
  dependencies: Server_26155;
  can_undo_layout?: Server_516;
  [k: string]: unknown;
}
export interface ServerConversationsControllerSaveRequest {
  path: {
    story_id: string;
    conversation_id: string;
  };
  body: {
    links: {
      one_way_source_handle?: string;
      two_way?: boolean;
      id: string;
      source: string;
      target: string;
      source_handle?: string;
      target_handle?: string;
      traversal?: "normal" | "once" | "else";
      once_key?: string;
    }[];
    name: string;
    nodes: {
      gate_spacing?: number;
      created_at?: string;
      meta_state?: {
        state: Validator_20__Schema0;
        include_other?: boolean;
        branch_value_ids?: string[];
        /**
         * @minItems 2
         */
        inputs: Validator_20__Schema0[];
      } | null;
      state_change_mode?: "multiple" | "single";
      state_change_state_id?: string;
      state_change_value_ids?: string[];
      state_change_from?: {
        [k: string]: string[];
      };
      state_changes?: {
        [k: string]: string | number;
      };
      character_actions?: {
        observer_id: string;
        subject_id: string;
        regard_delta?: number;
        regard_limit?: number;
        once_per_story?: boolean;
        characteristics?: {
          [k: string]: number;
        };
        consequence_id: string;
        establish?: boolean;
        orientation?: -1 | 0 | 1;
        reason?: string;
        significance?: number;
        source: {
          id: string;
          kind: "conversation" | "story";
        };
      }[];
      image_node?: {
        byte_size: number;
        height: number;
        id: string;
        maturity_level?: number;
        name: string;
        url: string;
        width: number;
        [k: string]: unknown;
      } | null;
      chapter_id?: string;
      conversation_id?: string;
      part_id?: string;
      character_id: string | null;
      condition?: {
        source_condition_id?: string;
        source_output_id?: string;
        source_condition_name?: string;
        links: {
          id: string;
          source: string;
          source_handle: string;
          target: string;
          [k: string]: unknown;
        }[];
        nodes: {
          branches: {
            enabled?: boolean;
            unavailable?: boolean;
            id: string;
            label: string;
            numeric_value?: number;
            value?: string | number | boolean;
            [k: string]: unknown;
          }[];
          unavailable?: boolean;
          label_from_state?: boolean;
          image_node?: {
            byte_size: number;
            height: number;
            id: string;
            maturity_level?: number;
            name: string;
            url: string;
            width: number;
            [k: string]: unknown;
          } | null;
          id: string;
          include_other?: boolean;
          kind:
            | "start"
            | "connector"
            | "predicate"
            | "state"
            | "regard"
            | "test"
            | "and"
            | "or"
            | "sum"
            | "exit";
          name: string;
          output_mode?: "gates" | "value";
          position: {
            x: number;
            y: number;
            [k: string]: unknown;
          };
          predicate?: {
            id: string;
            key: string;
            kind:
              "subject" | "trait" | "skill" | "item_quality" | "tag" | "state";
            operator:
              | "="
              | "!="
              | ">"
              | ">="
              | "<"
              | "<="
              | "exists"
              | "!exists"
              | "earned";
            value: string | number | boolean;
            [k: string]: unknown;
          };
          regard?: {
            observer_id: string;
            subject_id: string;
            [k: string]: unknown;
          };
          state_id?: string;
          test_operator?: "=" | "!=" | ">" | ">=" | "<" | "<=";
          [k: string]: unknown;
        }[];
        [k: string]: unknown;
      };
      id: string;
      isNarration?: boolean;
      kind:
        | "avatar_branch"
        | "entry"
        | "statement"
        | "conversation"
        | "chapter"
        | "conversation_link"
        | "condition"
        | "result"
        | "regard_change"
        | "connector"
        | "once"
        | "else"
        | "end"
        | "exit";
      position: {
        x: number;
        y: number;
      };
      text: string;
    }[];
  };
}
export interface ServerConversationsControllerSaveResponse {
  links: Server_26093;
  name: string;
  nodes: Server_9800;
  id: string;
  story_id: string;
  dependencies: Server_26155;
  can_undo_layout?: Server_516;
  [k: string]: unknown;
}
export interface ServerConversationsControllerRemoveRequest {
  path: {
    story_id: string;
    conversation_id: string;
  };
}
export interface ServerConversationsControllerRemoveResponse {
  id: string;
  [k: string]: unknown;
}
export interface ServerConversationsControllerLayoutRequest {
  path: {
    story_id: string;
    conversation_id: string;
  };
}
export interface ServerConversationsControllerLayoutResponse {
  can_undo: boolean;
  can_redo: boolean;
  [k: string]: unknown;
}
export interface ServerConversationsControllerRestoreRequest {
  path: {
    story_id: string;
    conversation_id: string;
    direction: string;
  };
}
export interface ServerConversationsControllerRestoreResponse {
  links: Server_26093;
  name: string;
  nodes: Server_9800;
  id: string;
  story_id: string;
  dependencies: Server_26155;
  can_undo_layout?: Server_516;
  [k: string]: unknown;
}
export interface ServerConversationsControllerDuplicateRequest {
  path: {
    story_id: string;
    conversation_id: string;
  };
}
export interface ServerConversationsControllerDuplicateResponse {
  links: Server_26093;
  name: string;
  nodes: Server_9800;
  id: string;
  story_id: string;
  dependencies: Server_26155;
  can_undo_layout?: Server_516;
  [k: string]: unknown;
}
export interface ServerConversationsControllerReadStatementRequest {
  path: {
    story_id: string;
    conversation_id: string;
    node_id: string;
  };
}
export interface ServerConversationsControllerReadStatementResponse {
  text: string;
  [k: string]: unknown;
}
export interface ServerConversationsControllerSaveStatementRequest {
  path: {
    story_id: string;
    conversation_id: string;
    node_id: string;
  };
  body: StatementTextInput;
}
export interface StatementTextInput {
  expected_text: string;
  text: string;
  [k: string]: unknown;
}
export interface ServerConversationsControllerSaveStatementResponse {
  text: string;
  [k: string]: unknown;
}
export interface ServerReviewMessagesControllerListRequest {
  path: {
    story_id: string;
  };
}
export interface Server_29478 {
  maturity_level: number;
  sender_id: string;
  recipient_id: string;
  kind: string;
  [k: string]: unknown;
}
export interface ServerReviewMessagesControllerSendRequest {
  path: {
    story_id: string;
    edition_id: string;
  };
  body: {
    reply_to_id?: string | null;
    discord_guild_id?: string | null;
    discord_channel_id?: string | null;
    discord_thread_id?: string | null;
    discord_message_id?: string | null;
    maturity_level?: number;
    maturity_acknowledged?: boolean;
    body: string;
    kind:
      | "comment"
      | "question"
      | "request"
      | "suggestion"
      | "approval"
      | "activation_request"
      | "review_request";
    page_id?: string | null;
  };
}
export interface ServerReviewMessagesControllerSendResponse {
  [k: string]: unknown;
}
export interface ServerReviewMessagesControllerEditionMessagesRequest {
  path: {
    story_id: string;
    edition_id: string;
  };
  query?: {
    cursor?: Server_95;
  };
}
export interface ServerReviewMessagesControllerEditionMessagesResponse {
  items: Server_29479;
  /**
   * Unconstrained at the TypeScript boundary; see runtime validation in this operation’s contract trace.
   */
  next_cursor: {
    [k: string]: unknown;
  };
  [k: string]: unknown;
}
export interface ServerReviewMessagesControllerBlockRequest {
  path: {
    story_id: string;
    edition_id: string;
  };
  body: {
    reply_to_id?: string | null;
    discord_guild_id?: string | null;
    discord_channel_id?: string | null;
    discord_thread_id?: string | null;
    discord_message_id?: string | null;
    maturity_level?: number;
    maturity_acknowledged?: boolean;
    body: string;
  };
}
export interface ServerReviewMessagesControllerBlockResponse {
  [k: string]: unknown;
}
export interface ServerReviewMessagesControllerRemoveActionRequest {
  path: {
    story_id: string;
    edition_id: string;
    message_id: string;
  };
}
export interface ServerReviewMessagesControllerRemoveActionResponse {
  [k: string]: unknown;
}
export interface ServerEditionOutlineControllerOutlineRequest {
  path: {
    story_id: string;
    edition_id: string;
  };
}
export interface ServerEditionOutlineControllerOutlineResponse {
  edition_id: string;
  /**
   * Unconstrained at the TypeScript boundary; see runtime validation in this operation’s contract trace.
   */
  audience_rating: {
    [k: string]: unknown;
  };
  /**
   * Unconstrained at the TypeScript boundary; see runtime validation in this operation’s contract trace.
   */
  maturity_level: {
    [k: string]: unknown;
  };
  /**
   * Unconstrained at the TypeScript boundary; see runtime validation in this operation’s contract trace.
   */
  status: {
    [k: string]: unknown;
  };
  graph: Server_30434;
  /**
   * Unconstrained at the TypeScript boundary; see runtime validation in this operation’s contract trace.
   */
  number: {
    [k: string]: unknown;
  };
  /**
   * Unconstrained at the TypeScript boundary; see runtime validation in this operation’s contract trace.
   */
  previous_number: {
    [k: string]: unknown;
  };
  story_id: string;
  title: string;
  changed_ids: Server_176;
  removed: Server_30427;
  [k: string]: unknown;
}
export interface Server_30434 {
  avatars?: Server_13102;
  approved_at: string;
  blocks: Server_30443;
  links: Server_11077;
  play?: StoryPlayContext;
  typography?: StoryTypography;
  [k: string]: unknown;
}
export interface AvatarIdentity {
  first_name?: Server_95;
  id: string;
  name: string;
  [k: string]: unknown;
}
export interface Server_30443 {
  /**
   * Gets or sets the length of the array. This is a number one higher than the highest index in the array.
   */
  length: number;
  "__@unscopables@152": Server_30686;
  [k: string]: unknown;
}
/**
 * Is an object whose properties have the value 'true'
 * when they will be absent when used in a 'with' statement.
 */
export interface Server_30686 {
  /**
   * Gets or sets the length of the array. This is a number one higher than the highest index in the array.
   */
  length?: false | true;
  /**
   * Is an object whose properties have the value 'true'
   * when they will be absent when used in a 'with' statement.
   */
  "__@unscopables@152"?: false | true;
  [k: string]: unknown;
}
export interface Server_30426 {
  id: string;
  title: string;
  [k: string]: unknown;
}
export interface ServerEditionOutlineControllerPreviewRequest {
  path: {
    story_id: string;
    edition_id: string;
    section_id: string;
  };
}
export interface ServerEditionOutlineControllerPreviewResponse {
  conversations: ConversationSnapshot;
  document: null;
  documents: Record<string, never>;
  graph: StorySectionGraph;
  playback_token: string;
  section_id: string;
  story_id: string;
  title: string;
  [k: string]: unknown;
}
export interface ConversationSnapshot {
  identities?: Server_12198;
  configuration?: RelationshipConfiguration;
  avatar_ids?: Server_176;
  relationships?: Server_12203;
  reputations?: Server_12206;
  characters: Server_12209;
  conversations: Server_12210;
  [k: string]: unknown;
}
export interface StorySectionGraph {
  dependencies?: Server_10323;
  created_section_id?: Server_95;
  play?: StoryPlayContext;
  blocks: Server_8736;
  links: Server_11077;
  version_id?: Server_95;
  version_key?: Server_95;
  [k: string]: unknown;
}
export interface ServerEditionsControllerListRequest {
  path: {
    story_id: string;
  };
}
export interface ServerEditionsControllerSubmitRequest {
  path: {
    story_id: string;
  };
}
export interface ServerEditionsControllerSubmitResponse {
  [k: string]: unknown;
}
export interface ServerEditionsControllerPrivacyRequest {
  path: {
    story_id: string;
    edition_id: string;
  };
  body: {
    is_private: boolean;
  };
}
/**
 * Unconstrained at the TypeScript boundary; see runtime validation in this operation’s contract trace.
 */
export interface ServerEditionsControllerPrivacyResponse {
  [k: string]: unknown;
}
export interface ServerEditionsControllerApproveRequest {
  path: {
    story_id: string;
    edition_id: string;
  };
}
export interface ServerEditionsControllerApproveResponse {
  [k: string]: unknown;
}
export interface ServerEditionsControllerDisapproveRequest {
  path: {
    story_id: string;
    edition_id: string;
  };
}
export interface ServerEditionsControllerReviewRequest {
  path: {
    story_id: string;
    edition_id: string;
  };
}
export interface ServerEditionsControllerReviewResponse {
  [k: string]: unknown;
}
export interface ServerEditionsControllerPublishRequest {
  path: {
    story_id: string;
    edition_id: string;
  };
}
export interface ServerEditionsControllerPublishResponse {
  [k: string]: unknown;
}
export interface ServerEditionsControllerUnpublishRequest {
  path: {
    story_id: string;
    edition_id: string;
  };
}
export interface ServerEditionsControllerUnpublishResponse {
  [k: string]: unknown;
}
export interface ServerEditionsControllerAccessRequest {
  path: {
    story_id: string;
  };
}
export interface ServerEditionsControllerAccessResponse {
  /**
   * Unconstrained at the TypeScript boundary; see runtime validation in this operation’s contract trace.
   */
  editions: {
    [k: string]: unknown;
  };
  /**
   * Unconstrained at the TypeScript boundary; see runtime validation in this operation’s contract trace.
   */
  invites: {
    [k: string]: unknown;
  };
  /**
   * Unconstrained at the TypeScript boundary; see runtime validation in this operation’s contract trace.
   */
  is_private: {
    [k: string]: unknown;
  };
  /**
   * Unconstrained at the TypeScript boundary; see runtime validation in this operation’s contract trace.
   */
  is_published: {
    [k: string]: unknown;
  };
  revisions: Server_31214;
  [k: string]: unknown;
}
export interface EditionRevisions {
  choices: number;
  section_containers: number;
  sections: number;
  states: number;
  total: number;
  [k: string]: unknown;
}
export interface ServerEditionsControllerSaveAccessRequest {
  path: {
    story_id: string;
  };
  body: {
    is_private: boolean;
  };
}
export interface ServerEditionsControllerSaveAccessResponse {
  /**
   * Unconstrained at the TypeScript boundary; see runtime validation in this operation’s contract trace.
   */
  editions: {
    [k: string]: unknown;
  };
  /**
   * Unconstrained at the TypeScript boundary; see runtime validation in this operation’s contract trace.
   */
  invites: {
    [k: string]: unknown;
  };
  /**
   * Unconstrained at the TypeScript boundary; see runtime validation in this operation’s contract trace.
   */
  is_private: {
    [k: string]: unknown;
  };
  /**
   * Unconstrained at the TypeScript boundary; see runtime validation in this operation’s contract trace.
   */
  is_published: {
    [k: string]: unknown;
  };
  revisions: Server_31214;
  [k: string]: unknown;
}
export interface ServerEditionsControllerInviteRequest {
  path: {
    story_id: string;
  };
  body:
    | {
        edition_id?: string | null;
        /**
         * @minItems 1
         * @maxItems 5
         */
        emails: string[];
      }
    | {
        edition_id?: string | null;
        email: string;
      };
}
export interface ServerEditionsControllerInviteResponse {
  /**
   * Unconstrained at the TypeScript boundary; see runtime validation in this operation’s contract trace.
   */
  editions: {
    [k: string]: unknown;
  };
  /**
   * Unconstrained at the TypeScript boundary; see runtime validation in this operation’s contract trace.
   */
  invites: {
    [k: string]: unknown;
  };
  /**
   * Unconstrained at the TypeScript boundary; see runtime validation in this operation’s contract trace.
   */
  is_private: {
    [k: string]: unknown;
  };
  /**
   * Unconstrained at the TypeScript boundary; see runtime validation in this operation’s contract trace.
   */
  is_published: {
    [k: string]: unknown;
  };
  revisions: Server_31214;
  [k: string]: unknown;
}
export interface ServerEditionsControllerRevokeRequest {
  path: {
    story_id: string;
    invite_id: string;
  };
}
export interface ServerEditionsControllerRevokeResponse {
  /**
   * Unconstrained at the TypeScript boundary; see runtime validation in this operation’s contract trace.
   */
  editions: {
    [k: string]: unknown;
  };
  /**
   * Unconstrained at the TypeScript boundary; see runtime validation in this operation’s contract trace.
   */
  invites: {
    [k: string]: unknown;
  };
  /**
   * Unconstrained at the TypeScript boundary; see runtime validation in this operation’s contract trace.
   */
  is_private: {
    [k: string]: unknown;
  };
  /**
   * Unconstrained at the TypeScript boundary; see runtime validation in this operation’s contract trace.
   */
  is_published: {
    [k: string]: unknown;
  };
  revisions: Server_31214;
  [k: string]: unknown;
}
export interface ServerStoryExportControllerDownloadRequest {
  path: {
    story_id: string;
  };
  query?: {
    /**
     * Unconstrained at the TypeScript boundary; see runtime validation in this operation’s contract trace.
     */
    include?: {
      [k: string]: unknown;
    };
  };
}
export interface ServerPlaythroughControllerOpenRequest {
  path: {
    story_id: string;
  };
  body: {
    edition_id?: string;
    isPreview: boolean;
  };
}
export interface ServerPlaythroughControllerOpenResponse {
  id: string;
  user_id: string;
  story_id: string;
  edition_id: string | null;
  isPreview: boolean;
  playthrough_number: number;
  checkpoint_id: string;
  progress: unknown;
  created_at: string;
  updated_at: string;
  [k: string]: unknown;
}
export interface ServerPlaythroughControllerSaveRequest {
  path: {
    story_id: string;
    id: string;
  };
  body: {
    relationship_actions?: {
      observer_id: string;
      subject_id: string;
      regard_delta?: number;
      regard_limit?: number;
      once_per_story?: boolean;
      characteristics?: {
        [k: string]: number;
      };
      consequence_id: string;
      establish?: boolean;
      orientation?: -1 | 0 | 1;
      reason?: string;
      significance?: number;
      source: {
        id: string;
        kind: "conversation" | "story";
      };
      id: string;
      occurrence_id: string;
    }[];
    checkpoint_id: string;
    playthrough_number: number;
    progress: {
      avatar_id?: string | null;
      current_section_id: string | null;
      notes?: {
        [k: string]: string;
      };
      history: {
        [k: string]: Validator_26__Schema0;
      }[];
      visits: {
        [k: string]: Validator_26__Schema1;
      }[];
      selections: {
        [k: string]: Validator_26__Schema2;
      }[];
      values: {
        [k: string]: Validator_26__Schema3;
      };
      conversations: {
        [k: string]: Validator_26__Schema4;
      };
      content: Validator_26__Schema5;
      page_start: number;
      page_starts: number[];
      page_title: string;
      target_handle?: string;
      [k: string]: unknown;
    };
  };
}
export interface ServerPlaythroughControllerSaveResponse {
  checkpoint_id: string;
  relationships?: RelationshipSessionView;
  [k: string]: unknown;
}
export interface RelationshipSessionView {
  history: Server_13972;
  initial: RelationshipCatalog;
  relationships: Server_33471;
  playthrough_id: string;
  playthrough_number: number;
  story_id: string;
  [k: string]: unknown;
}
export interface CharacterActionRecord {
  recorded_at: string;
  sequence: number;
  id: string;
  occurrence_id: string;
  regard_delta?: Server_622;
  regard_limit?: Server_622;
  once_per_story?: Server_516;
  characteristics?: Partial1;
  consequence_id: string;
  establish?: Server_516;
  observer_id: string;
  orientation?: Server_9446;
  reason: string;
  significance?: Server_622;
  source: Server_10374;
  subject_id: string;
  playthrough_id: string;
  playthrough_number: number;
  story_id: string;
  [k: string]: unknown;
}
export interface RelationshipCatalog {
  notes?: Server_33468;
  configuration?: RelationshipConfiguration;
  avatar_ids?: Server_176;
  characters: Server_11932;
  relationships: Server_12203;
  reputations: Server_12206;
  [k: string]: unknown;
}
export interface RelationshipNote {
  observer_id: string;
  subject_id: string;
  notes: string;
  [k: string]: unknown;
}
export interface RelationshipProjection {
  appraisal: Server_13040;
  contact_count: number;
  observer_id: string;
  subject_id: string;
  [k: string]: unknown;
}
export interface ServerPlaythroughControllerRelationshipsRequest {
  path: {
    story_id: string;
    id: string;
  };
}
export interface ServerPlaythroughControllerRelationshipsResponse {
  history: Server_13972;
  initial: RelationshipCatalog;
  relationships: Server_33471;
  playthrough_id: string;
  playthrough_number: number;
  story_id: string;
  [k: string]: unknown;
}
export interface ServerPlaythroughControllerResetRequest {
  path: {
    story_id: string;
    id: string;
  };
}
export interface ServerPlaythroughControllerResetResponse {
  id: string;
  user_id: string;
  story_id: string;
  edition_id: string | null;
  isPreview: boolean;
  playthrough_number: number;
  checkpoint_id: string;
  progress: unknown;
  created_at: string;
  updated_at: string;
  [k: string]: unknown;
}
export interface ServerCommentsControllerSendRequest {
  path: {
    story_id: string;
  };
  body: {
    maturity_level?: number;
    maturity_acknowledged?: boolean;
    body: string;
    page_id: string;
    scope?: "page" | "story";
    snapshot: string;
    target: "author" | "public" | "staff";
    title: string;
    tone: "like" | "neutral" | "dislike" | "question";
  };
}
export interface Server_34089 {
  notice?: Server_95;
  /**
   * Unconstrained at the TypeScript boundary; see runtime validation in this operation’s contract trace.
   */
  id: {
    [k: string]: unknown;
  };
  [k: string]: unknown;
}
export interface Server_34090 {
  /**
   * Unconstrained at the TypeScript boundary; see runtime validation in this operation’s contract trace.
   */
  id: {
    [k: string]: unknown;
  };
  notice: string;
  discourse_url?: Server_34081;
  [k: string]: unknown;
}
export interface ServerCommentsControllerListRequest {
  path: {
    story_id: string;
  };
}
export interface ServerCommentsControllerPolicyRequest {
  path: {
    story_id: string;
  };
  query?: {
    snapshot?: Server_95;
  };
}
export interface ServerCommentsControllerPolicyResponse {
  is_adult: boolean;
  story_is_adult: boolean;
  /**
   * Unconstrained at the TypeScript boundary; see runtime validation in this operation’s contract trace.
   */
  comment_maturity_level: {
    [k: string]: unknown;
  };
  /**
   * Unconstrained at the TypeScript boundary; see runtime validation in this operation’s contract trace.
   */
  effective_comment_maturity_level: {
    [k: string]: unknown;
  };
  /**
   * Unconstrained at the TypeScript boundary; see runtime validation in this operation’s contract trace.
   */
  sender_write_maturity_level: {
    [k: string]: unknown;
  };
  terms: Server_30120;
  [k: string]: unknown;
}
export interface ModerationLanguageTerm {
  adult_language: boolean;
  escalation_level: number;
  id: string;
  kind: Server_34555;
  notes: string;
  pattern: string;
  [k: string]: unknown;
}
export interface ServerCommentsControllerSetPolicyRequest {
  path: {
    story_id: string;
  };
  body: {
    comment_maturity_level: number | null;
  };
}
export interface ServerCommentsControllerSetPolicyResponse {
  comment_maturity_level: Server_1862;
  [k: string]: unknown;
}
export interface ServerCreationPortraitControllerGenerateRequest {
  body: {
    prompt: string;
  };
}
export interface ServerCreationPortraitControllerGenerateResponse {
  data_url: string;
  height: number;
  name: string;
  /**
   * Unconstrained at the TypeScript boundary; see runtime validation in this operation’s contract trace.
   */
  usage: {
    [k: string]: unknown;
  };
  width: number;
  [k: string]: unknown;
}
export interface ServerTrashControllerReadRequest {
  path: {
    story_id: string;
  };
  query: {
    kind: Server_34711;
    context_id: Server_95;
  };
}
export interface ServerTrashControllerReadResponse {
  block_count: number;
  blocks: Server_34739;
  link_count: number;
  links: Server_34772;
  [k: string]: unknown;
}
export interface Server_34736 {
  /**
   * Unconstrained at the TypeScript boundary; see runtime validation in this operation’s contract trace.
   */
  deleted_at: {
    [k: string]: unknown;
  };
  /**
   * Unconstrained at the TypeScript boundary; see runtime validation in this operation’s contract trace.
   */
  id: {
    [k: string]: unknown;
  };
  /**
   * Unconstrained at the TypeScript boundary; see runtime validation in this operation’s contract trace.
   */
  name: {
    [k: string]: unknown;
  };
  [k: string]: unknown;
}
export interface Server_34769 {
  /**
   * Unconstrained at the TypeScript boundary; see runtime validation in this operation’s contract trace.
   */
  deleted_at: {
    [k: string]: unknown;
  };
  /**
   * Unconstrained at the TypeScript boundary; see runtime validation in this operation’s contract trace.
   */
  id: {
    [k: string]: unknown;
  };
  name: string;
  [k: string]: unknown;
}
export interface ServerTrashControllerCountsRequest {
  path: {
    story_id: string;
  };
  query: {
    kind: Server_34711;
    context_id: Server_95;
  };
}
export interface ServerTrashControllerCountsResponse {
  block_count: number;
  link_count: number;
  [k: string]: unknown;
}
export interface ServerTrashControllerRestoreRequest {
  path: {
    story_id: string;
  };
  body: Omit;
}
export interface Omit {
  kind: Server_34711;
  context_id?: Server_1027;
  item_id: string;
  item_kind: Server_35169;
  [k: string]: unknown;
}
export interface ServerTrashControllerRestoreResponse {
  block_count: number;
  blocks: Server_34739;
  link_count: number;
  links: Server_34772;
  [k: string]: unknown;
}
export interface ServerStoriesControllerListRequest {}
export interface StorySummary {
  maturity_level?: Server_622;
  audience_rating?: Server_35584;
  approval_status?: Server_35590;
  edition_number?: Server_11724;
  is_private?: Server_516;
  is_published?: Server_516;
  cover_image_url: Server_517;
  description: string;
  id: string;
  title: string;
  version_created_at: string;
  [k: string]: unknown;
}
export interface ServerStoriesControllerDuplicatePageRequest {
  path: {
    story_id: string;
    section_id: string;
  };
}
export interface ServerStoriesControllerDuplicatePageResponse {
  id: string;
  [k: string]: unknown;
}
export interface ServerStoriesControllerDeletePageRequest {
  path: {
    story_id: string;
    section_id: string;
  };
}
export interface ServerStoriesControllerDeletePageResponse {
  /**
   * Unconstrained at the TypeScript boundary; see runtime validation in this operation’s contract trace.
   */
  id: {
    [k: string]: unknown;
  };
  [k: string]: unknown;
}
export interface ServerStoriesControllerSetCoverRecordRequest {
  path: {
    story_id: string;
  };
  body: Server_35856;
}
export interface Server_35856 {
  image_id: string;
  [k: string]: unknown;
}
export interface ServerStoriesControllerSetCoverRecordResponse {
  author_id: Server_517;
  authors: Server_35864;
  cover_image: Server_10766;
  created_at: string;
  id: string;
  last_version: number;
  version_created_at: string;
  character_statistics?: Server_516;
  setting_time?: Server_35876;
  genre?: Server_95;
  setting?: Server_95;
  tone?: Server_95;
  avatar_character_ids?: Server_176;
  structure?: Server_35963;
  maturity_level?: Server_622;
  audience_rating?: Server_35584;
  ai_content_percent: number;
  description: string;
  name: string;
  outline: string;
  version_id?: Server_95;
  version_key?: Server_95;
  [k: string]: unknown;
}
export interface AuthorRecord {
  cover_image_id: Server_517;
  description: string;
  email: Server_517;
  icon_image_id: Server_517;
  id: string;
  name: string;
  relationship: Server_35873;
  [k: string]: unknown;
}
export interface StoryTime {
  quality: Server_35882;
  year?: Server_11724;
  date?: Server_95;
  era?: Server_35955;
  [k: string]: unknown;
}
export interface ServerStoriesControllerUploadCoverRequest {
  path: {
    story_id: string;
  };
  body: Omit1;
}
export interface Omit1 {
  name: string;
  maturity_level?: Server_622;
  data_url: string;
  [k: string]: unknown;
}
export interface ServerStoriesControllerUploadCoverResponse {
  author_id: Server_517;
  authors: Server_35864;
  cover_image: Server_10766;
  created_at: string;
  id: string;
  last_version: number;
  version_created_at: string;
  character_statistics?: Server_516;
  setting_time?: Server_35876;
  genre?: Server_95;
  setting?: Server_95;
  tone?: Server_95;
  avatar_character_ids?: Server_176;
  structure?: Server_35963;
  maturity_level?: Server_622;
  audience_rating?: Server_35584;
  ai_content_percent: number;
  description: string;
  name: string;
  outline: string;
  version_id?: Server_95;
  version_key?: Server_95;
  [k: string]: unknown;
}
export interface ServerStoriesControllerImageRequest {
  path: {
    story_id: string;
    image_id: string;
  };
  query?: {
    approved_at?: Server_95;
    relay?: Server_95;
  };
}
export interface ServerStoriesControllerAuthorImageRequest {
  path: {
    author_id: string;
    image_id: string;
  };
}
export interface ServerStoryStatesControllerSelectionRequest {
  path: {
    story_id: string;
    section_id: string;
  };
}
export interface ServerStoryStatesControllerSelectionResponse {
  state_id: Server_517;
  state_value_id: Server_517;
  state_change_mode: Server_10343;
  branch_value_ids: Server_176;
  [k: string]: unknown;
}
export interface ServerStoryStatesControllerSelectRequest {
  path: {
    story_id: string;
    section_id: string;
    state_id: string;
  };
  body: {
    state_value_id: Server_95;
    state_change_mode: Server_10344;
    branch_value_ids: Server_176;
    [k: string]: unknown;
  };
}
export interface ServerStoryStatesControllerSelectResponse {
  state_id: string;
  [k: string]: unknown;
}
export interface ServerStoryStatesControllerOptionsRequest {
  path: {
    story_id: string;
  };
}
export interface ServerStoryStatesControllerUsageSummaryRequest {
  path: {
    story_id: string;
    state_id: string;
  };
}
export interface ServerStoryStatesControllerUsageDetailsRequest {
  path: {
    story_id: string;
    state_id: string;
    kind: string;
  };
}
export interface StateAssociationUsage {
  association_id: string;
  owner_kind?: Server_95;
  invalid: boolean;
  option_key?: Server_95;
  role: string;
  response_id?: Server_95;
  response_name?: Server_95;
  condition_node_id?: Server_95;
  context_name?: Server_95;
  section_kind?: Server_95;
  context_id: Server_517;
  id: string;
  kind: Server_37835;
  name: string;
  resource_id?: Server_95;
  section_id?: Server_95;
  [k: string]: unknown;
}
export interface ServerStoryStatesControllerAssociationsRequest {
  path: {
    story_id: string;
    state_id: string;
  };
}
export interface ServerStoryStatesControllerListRequest {
  path: {
    story_id: string;
  };
  query?: {
    ids?: Server_95;
  };
}
export interface ServerStoryStatesControllerSaveRequest {
  path: {
    story_id: string;
  };
  body: {
    unavailable?: boolean;
    is_boolean?: boolean;
    revision_id?: string;
    version_id?: string;
    version_key?: string;
    template_id?: string;
    /**
     * @minItems 2
     * @maxItems 2
     */
    heritage?: Validator_14Root[];
    intermediates?: Validator_14Root[];
    description: string;
    id: string;
    meta?: {
      leading_inputs?: {
        state_id: string;
        value_ids: string[];
      }[];
      cells: {
        leading_value_ids?: (string | null)[];
        column_value_id: string | null;
        output_value_id: string;
        row_value_id: string | null;
      }[];
      column_state_id: string;
      column_value_ids: string[];
      /**
       * @minItems 1
       */
      outputs: {
        color: string;
        value_id: string;
      }[];
      row_state_id: string;
      row_value_ids: string[];
      unknown_value_id: string;
    };
    name: string;
    start_value_id: string;
    /**
     * @minItems 1
     */
    state_values: {
      unavailable?: boolean;
      id: string;
      key?: string;
      rename_scope?: "all" | "diverge";
      name: string;
      numeric_value?: number;
    }[];
  };
}
export interface Validator_14Root {
  unavailable?: boolean;
  is_boolean?: boolean;
  revision_id?: string;
  version_id?: string;
  version_key?: string;
  template_id?: string;
  /**
   * @minItems 2
   * @maxItems 2
   */
  heritage?: Validator_14Root[];
  intermediates?: Validator_14Root[];
  description: string;
  id: string;
  meta?: {
    leading_inputs?: {
      state_id: string;
      value_ids: string[];
    }[];
    cells: {
      leading_value_ids?: (string | null)[];
      column_value_id: string | null;
      output_value_id: string;
      row_value_id: string | null;
    }[];
    column_state_id: string;
    column_value_ids: string[];
    /**
     * @minItems 1
     */
    outputs: {
      color: string;
      value_id: string;
    }[];
    row_state_id: string;
    row_value_ids: string[];
    unknown_value_id: string;
  };
  name: string;
  start_value_id: string;
  /**
   * @minItems 1
   */
  state_values: {
    unavailable?: boolean;
    id: string;
    key?: string;
    rename_scope?: "all" | "diverge";
    name: string;
    numeric_value?: number;
  }[];
}
export interface ServerStoryStatesControllerSaveResponse {
  version_id?: Server_95;
  version_key?: Server_95;
  unavailable?: Server_516;
  is_boolean?: Server_516;
  template_id?: Server_95;
  description: string;
  heritage?: Server_9835;
  id: string;
  intermediates?: Server_9835;
  meta?: MetaStateDefinition;
  name: string;
  revision_id?: Server_95;
  start_value_id: string;
  state_values: Server_10772;
  [k: string]: unknown;
}
export interface ServerStoryStatesControllerAnalyzeRequest {
  path: {
    story_id: string;
  };
  body: {
    unavailable?: boolean;
    is_boolean?: boolean;
    revision_id?: string;
    version_id?: string;
    version_key?: string;
    template_id?: string;
    /**
     * @minItems 2
     * @maxItems 2
     */
    heritage?: Validator_14Root[];
    intermediates?: Validator_14Root[];
    description: string;
    id: string;
    meta?: {
      leading_inputs?: {
        state_id: string;
        value_ids: string[];
      }[];
      cells: {
        leading_value_ids?: (string | null)[];
        column_value_id: string | null;
        output_value_id: string;
        row_value_id: string | null;
      }[];
      column_state_id: string;
      column_value_ids: string[];
      /**
       * @minItems 1
       */
      outputs: {
        color: string;
        value_id: string;
      }[];
      row_state_id: string;
      row_value_ids: string[];
      unknown_value_id: string;
    };
    name: string;
    start_value_id: string;
    /**
     * @minItems 1
     */
    state_values: {
      unavailable?: boolean;
      id: string;
      key?: string;
      rename_scope?: "all" | "diverge";
      name: string;
      numeric_value?: number;
    }[];
  } & {
    [k: string]: unknown;
  };
}
export interface ServerStoryStatesControllerAnalyzeResponse {
  /**
   * Unconstrained at the TypeScript boundary; see runtime validation in this operation’s contract trace.
   */
  feedback: {
    [k: string]: unknown;
  };
  /**
   * Unconstrained at the TypeScript boundary; see runtime validation in this operation’s contract trace.
   */
  usage: {
    [k: string]: unknown;
  };
  [k: string]: unknown;
}
export interface ServerStoryStatesControllerRemoveRequest {
  path: {
    story_id: string;
    state_id: string;
  };
}
export interface ServerStoryStatesControllerRemoveResponse {
  id: string;
  [k: string]: unknown;
}
export interface ServerImageInputControllerCatalogRequest {}
export interface ServerImageInputControllerGenerateRequest {
  body: {
    prompt: string;
  };
}
export interface ServerImageInputControllerGenerateResponse {
  name: string;
  data_url: string;
  height: number;
  /**
   * Unconstrained at the TypeScript boundary; see runtime validation in this operation’s contract trace.
   */
  usage: {
    [k: string]: unknown;
  };
  width: number;
  [k: string]: unknown;
}
export interface ServerImageRecordsControllerCatalogRequest {}
export interface ImageInputRecord1 {
  usage?: AiGenerationUsage1;
  filename?: StoryServer_91;
  origin?: StoryServer_173;
  appearance?: ImageAppearance1;
  source_height: number;
  source_url: string;
  source_width: number;
  story_id: StoryServer_135;
  maturity_level?: StoryServer_122;
  byte_size: number;
  height: number;
  id: string;
  name: string;
  url: string;
  width: number;
  version_id?: StoryServer_91;
  version_key?: StoryServer_91;
  [k: string]: unknown;
}
export interface AiGenerationUsage1 {
  charged_credits: number;
  input_tokens: number;
  output_tokens: number;
  remaining_credits: number;
  total_tokens: number;
  unlimited: boolean;
  [k: string]: unknown;
}
export interface ImageAppearance1 {
  crop: boolean;
  crop_bottom: number;
  crop_left: number;
  crop_right: number;
  crop_top: number;
  fill: boolean;
  fill_color: string;
  fit?: StoryServer_181;
  height: number;
  max_height?: StoryServer_122;
  horizontal?: StoryServer_189;
  stroke: boolean;
  stroke_color: string;
  stroke_width: number;
  vertical?: StoryServer_195;
  width: number;
  [k: string]: unknown;
}
export interface ServerImageRecordsControllerCreateRequest {
  body: {
    filename?: string;
    origin?: "upload" | "generated";
    retained?: boolean;
    appearance?: {
      max_height?: number;
      crop: boolean;
      crop_bottom: number;
      crop_left: number;
      crop_right: number;
      crop_top: number;
      fill: boolean;
      fill_color: string;
      fit?: "contain" | "cover";
      height: number;
      horizontal?: "left" | "center" | "right";
      stroke: boolean;
      stroke_color: string;
      stroke_width: number;
      vertical?: "top" | "center" | "bottom";
      width: number;
    };
    context_id: string;
    data_url?: string;
    maturity_level?: number;
    name?: string;
    source_data_url?: string;
    story_id?: string;
  };
}
export interface ServerImageRecordsControllerCreateResponse {
  usage?: AiGenerationUsage;
  filename?: Server_95;
  origin?: Server_19879;
  appearance?: ImageAppearance;
  source_height: number;
  source_url: string;
  source_width: number;
  story_id: Server_517;
  maturity_level?: Server_622;
  byte_size: number;
  height: number;
  id: string;
  name: string;
  url: string;
  width: number;
  version_id?: Server_95;
  version_key?: Server_95;
  [k: string]: unknown;
}
export interface ServerImageRecordsControllerReadRequest {
  path: {
    image_id: string;
  };
}
export interface ServerImageRecordsControllerReadResponse {
  usage?: AiGenerationUsage;
  filename?: Server_95;
  origin?: Server_19879;
  appearance?: ImageAppearance;
  source_height: number;
  source_url: string;
  source_width: number;
  story_id: Server_517;
  maturity_level?: Server_622;
  byte_size: number;
  height: number;
  id: string;
  name: string;
  url: string;
  width: number;
  version_id?: Server_95;
  version_key?: Server_95;
  [k: string]: unknown;
}
export interface ServerImageRecordsControllerWriteRequest {
  path: {
    image_id: string;
  };
  body: {
    filename?: string;
    origin?: "upload" | "generated";
    retained?: boolean;
    appearance?: {
      max_height?: number;
      crop: boolean;
      crop_bottom: number;
      crop_left: number;
      crop_right: number;
      crop_top: number;
      fill: boolean;
      fill_color: string;
      fit?: "contain" | "cover";
      height: number;
      horizontal?: "left" | "center" | "right";
      stroke: boolean;
      stroke_color: string;
      stroke_width: number;
      vertical?: "top" | "center" | "bottom";
      width: number;
    };
    context_id: string;
    data_url?: string;
    maturity_level?: number;
    name?: string;
    source_data_url?: string;
    story_id?: string;
  };
}
export interface ServerImageRecordsControllerWriteResponse {
  usage?: AiGenerationUsage;
  filename?: Server_95;
  origin?: Server_19879;
  appearance?: ImageAppearance;
  source_height: number;
  source_url: string;
  source_width: number;
  story_id: Server_517;
  maturity_level?: Server_622;
  byte_size: number;
  height: number;
  id: string;
  name: string;
  url: string;
  width: number;
  version_id?: Server_95;
  version_key?: Server_95;
  [k: string]: unknown;
}
export interface ServerImageRecordsControllerEventsRequest {
  path: {
    image_id: string;
  };
}
export interface ServerImageRecordsControllerEventsResponse {
  data: ImageInputRecord;
  [k: string]: unknown;
}
export interface ServerImageRecordsControllerLeaseRequest {
  path: {
    image_id: string;
  };
  body: {
    context_id: string;
  };
}
export interface ServerImageRecordsControllerLeaseResponse {
  usage?: AiGenerationUsage;
  filename?: Server_95;
  origin?: Server_19879;
  appearance?: ImageAppearance;
  source_height: number;
  source_url: string;
  source_width: number;
  story_id: Server_517;
  maturity_level?: Server_622;
  byte_size: number;
  height: number;
  id: string;
  name: string;
  url: string;
  width: number;
  version_id?: Server_95;
  version_key?: Server_95;
  [k: string]: unknown;
}
export interface ServerImageRecordsControllerGenerateRequest {
  path: {
    image_id: string;
  };
  body: {
    context_id: string;
    prompt: string;
    /**
     * @maxItems 3
     */
    reference_image_ids?: string[];
  };
}
export interface ServerImageRecordsControllerGenerateResponse {
  /**
   * Unconstrained at the TypeScript boundary; see runtime validation in this operation’s contract trace.
   */
  usage: {
    [k: string]: unknown;
  };
  filename?: Server_95;
  origin?: Server_19879;
  appearance?: ImageAppearance;
  source_height: number;
  source_url: string;
  source_width: number;
  story_id: Server_517;
  maturity_level?: Server_622;
  byte_size: number;
  height: number;
  id: string;
  name: string;
  url: string;
  width: number;
  version_id?: Server_95;
  version_key?: Server_95;
  [k: string]: unknown;
}
export interface ServerImageRecordsControllerPublicFileRequest {
  path: {
    image_id: string;
  };
}
export interface ServerImageRecordsControllerFileRequest {
  path: {
    image_id: string;
  };
}
export interface ServerImageRecordsControllerSourceRequest {
  path: {
    image_id: string;
  };
}
export interface ServerImageRecordsControllerReleaseRequest {
  path: {
    context_id: string;
  };
}
export interface ServerImageRecordsControllerReleaseResponse {
  removed: Server_176;
  [k: string]: unknown;
}
export interface StoryServerStoriesControllerSessionRequest {}
export interface StoryServerStoriesControllerSessionResponse {
  user: StoryServer_782;
  [k: string]: unknown;
}
export interface StoryServer_782 {
  actions: StoryServer_136;
  token_id?: StoryServer_91;
  token_story_id?: StoryServer_91;
  id: string;
  name: string;
  [k: string]: unknown;
}
export interface StoryServerStoriesControllerListRequest {}
export interface StoryServerStoriesControllerListResponse {
  stories: StoryServer_831;
  [k: string]: unknown;
}
export interface StoryServer_830 {
  id: string;
  title: string;
  [k: string]: unknown;
}
export interface StoryServerStoriesControllerCreateRequest {
  body: {
    actor_id?: string;
    story_id?: string;
    title: string;
    description?: string;
    outline?: string;
    maturity_level?: number;
    create_only?: boolean;
    metadata_only?: boolean;
    [k: string]: unknown;
  };
}
export interface StoryServer_891 {
  story: StoryServer_895;
  /**
   * Unconstrained at the TypeScript boundary; see runtime validation in this operation’s contract trace.
   */
  story_id: {
    [k: string]: unknown;
  };
  [k: string]: unknown;
}
export interface StoryServer_895 {
  /**
   * Unconstrained at the TypeScript boundary; see runtime validation in this operation’s contract trace.
   */
  id: {
    [k: string]: unknown;
  };
  title: string;
  [k: string]: unknown;
}
export interface StoryServer_892 {
  document: StoryDocument;
  /**
   * Unconstrained at the TypeScript boundary; see runtime validation in this operation’s contract trace.
   */
  story_id: {
    [k: string]: unknown;
  };
  [k: string]: unknown;
}
export interface StoryDocument {
  actions?: StoryServer_897;
  default_styles?: Partial6;
  image_catalog?: StoryServer_914;
  containment_version: 5;
  contents: StoryServer_919;
  references: StoryServer_1009;
  revision: number;
  root_node_id: string;
  schema_version: 5;
  story_id: string;
  story_name: string;
  story_title: string;
  facts: StoryServer_1021;
  containment_nodes: StoryServer_1044;
  containment_records: StoryServer_1071;
  state_items: StoryServer_1087;
  state_options: StoryServer_1110;
  state_rules: StoryServer_951;
  state_initialized?: StoryServer_1111;
  people: StoryServer_1113;
  places: StoryServer_1130;
  conversation_root_id?: StoryServer_91;
  conversations: StoryServer_1135;
  inventory_control?: StoryServer_1146;
  carrying_capacities?: StoryServer_1148;
  item_instances?: StoryServer_1151;
  item_types?: StoryServer_1154;
  role_selling?: StoryServer_1158;
  shops?: StoryServer_1163;
  [k: string]: unknown;
}
export interface Action {
  id: string;
  name: string;
  output_type: StoryServer_905;
  parameters?: StoryServer_907;
  script: string;
  title: string;
  [k: string]: unknown;
}
export interface Parameter {
  name: string;
  type: StoryServer_912;
  [k: string]: unknown;
}
export interface Partial6 {
  body?: Partial7;
  list?: Partial7;
  h1?: Partial7;
  h2?: Partial7;
  h3?: Partial7;
  h4?: Partial7;
  h5?: Partial7;
  h6?: Partial7;
  code?: Partial7;
  [k: string]: unknown;
}
export interface Partial7 {
  font_family?: StoryServer_91;
  font_size?: StoryServer_122;
  font_style?: StoryServer_344;
  font_weight?: StoryServer_122;
  line_height?: StoryServer_122;
  margin_bottom?: StoryServer_122;
  text_align?: StoryServer_348;
  text_decoration?: StoryServer_352;
  [k: string]: unknown;
}
export interface StudioCatalogImage {
  byte_size?: StoryServer_122;
  filename?: StoryServer_91;
  height: number;
  id: string;
  maturity_level?: StoryServer_122;
  name: string;
  origin?: StoryServer_173;
  src: string;
  width: number;
  [k: string]: unknown;
}
export interface StudioContent {
  branch_predicate?: StoryServer_925;
  inventory_test?: InventoryTest;
  action_id?: StoryServer_91;
  conversation_id?: StoryServer_91;
  fact_id?: StoryServer_91;
  mode?: StoryServer_949;
  rules?: StoryServer_951;
  continue?: StoryServer_128;
  description: string;
  id: string;
  kind: StoryServer_990;
  name: string;
  title: string;
  options: StoryServer_992;
  character_ids?: StoryServer_136;
  page_image?: StoryServer_997;
  page_text?: StoryServer_91;
  page_document?: StoryServer_91;
  fonts?: PlayerFonts;
  player_layouts?: StoryServer_406;
  reference_id?: StoryServer_91;
  [k: string]: unknown;
}
export interface StoryServer_920 {
  fact_id: string;
  kind: "fact";
  [k: string]: unknown;
}
export interface StoryServer_921 {
  action_id: string;
  arguments: StoryServer_136;
  kind: "action";
  [k: string]: unknown;
}
export interface StoryServer_922 {
  kind: "equation";
  output_type: StoryServer_932;
  source: string;
  [k: string]: unknown;
}
export interface StoryServer_923 {
  kind: "options";
  [k: string]: unknown;
}
export interface InventoryTest {
  item_type_id: string;
  mode: StoryServer_941;
  owner_id: string;
  requirements: StoryServer_943;
  [k: string]: unknown;
}
export interface InventoryRequirement {
  id: string;
  item_type_id: string;
  quantity: number;
  [k: string]: unknown;
}
export interface StateRule {
  expressions?: StoryServer_954;
  fact_id: string;
  id: string;
  value: StoryServer_971;
  [k: string]: unknown;
}
export interface FactExpression {
  id: string;
  predicate: StoryServer_968;
  upper?: StoryServer_969;
  value: StoryServer_970;
  [k: string]: unknown;
}
export interface StudioOption {
  branch_condition?: BranchCondition;
  inventory_quantity?: StoryServer_122;
  inventory_result?: StoryServer_128;
  image?: StoryServer_997;
  fact_id?: StoryServer_91;
  conversation_id?: StoryServer_91;
  conversation_target_id?: StoryServer_91;
  statement?: Statement;
  expressions?: StoryServer_954;
  description: string;
  id: string;
  label: string;
  outcome: StoryServer_1007;
  reference_id?: StoryServer_91;
  [k: string]: unknown;
}
export interface BranchCondition {
  equation?: StoryServer_91;
  is_else?: StoryServer_128;
  value?: StoryServer_91;
  [k: string]: unknown;
}
export interface StudioPageImage {
  catalog_id?: StoryServer_91;
  maturity_level?: StoryServer_122;
  alt: string;
  appearance?: ImageAppearance1;
  crop?: PercentCrop;
  aspect_ratio: number;
  data_uri: string;
  height?: StoryServer_122;
  rendered_data_uri?: StoryServer_91;
  width?: StoryServer_122;
  [k: string]: unknown;
}
export interface PercentCrop {
  unit: "%";
  x: number;
  y: number;
  width: number;
  height: number;
  [k: string]: unknown;
}
export interface Statement {
  id: string;
  person_id: string;
  speaker?: StoryServer_91;
  text: string;
  [k: string]: unknown;
}
export interface PlayerFonts {
  body: string;
  [k: string]: unknown;
}
export interface PlayerLayout {
  config: StoryServer_410;
  player: string;
  [k: string]: unknown;
}
export interface StoryServer_409 {
  [k: string]: StoryServer_410;
}
export interface StudioReference {
  id: string;
  target_id: string;
  target_type: StoryServer_1014;
  [k: string]: unknown;
}
export interface TruthFact {
  default_value: StoryServer_1022;
  kind: "boolean";
  show_in_summary?: StoryServer_128;
  source?: StoryServer_1029;
  system_key?: StoryServer_1034;
  code?: StoryServer_91;
  can_be_unset: boolean;
  description: string;
  id: string;
  name: string;
  title: string;
  [k: string]: unknown;
}
export interface NumericFact {
  benchmarks?: StoryServer_1037;
  default_value: StoryServer_89;
  kind: "numeric";
  maximum: StoryServer_89;
  minimum: StoryServer_89;
  show_in_summary?: StoryServer_128;
  source?: StoryServer_1029;
  system_key?: StoryServer_1034;
  code?: StoryServer_91;
  can_be_unset: boolean;
  description: string;
  id: string;
  name: string;
  title: string;
  [k: string]: unknown;
}
export interface NumericBenchmark {
  threshold: number;
  id: string;
  label: string;
  [k: string]: unknown;
}
export interface ListFact {
  default_value: StoryServer_1039;
  kind: "list";
  multiple_values_allowed: boolean;
  options: StoryServer_1040;
  show_in_summary?: StoryServer_128;
  source?: StoryServer_1029;
  system_key?: StoryServer_1034;
  code?: StoryServer_91;
  can_be_unset: boolean;
  description: string;
  id: string;
  name: string;
  title: string;
  [k: string]: unknown;
}
export interface FactOption {
  id: string;
  label: string;
  [k: string]: unknown;
}
export interface TextFact {
  default_value: StoryServer_135;
  kind: "text";
  show_in_summary?: StoryServer_128;
  source?: StoryServer_1029;
  system_key?: StoryServer_1034;
  code?: StoryServer_91;
  can_be_unset: boolean;
  description: string;
  id: string;
  name: string;
  title: string;
  [k: string]: unknown;
}
export interface ContainmentNode {
  content_type: StoryServer_1058;
  description: string;
  id: string;
  kind: StoryServer_1069;
  name: string;
  story_id: string;
  title: string;
  [k: string]: unknown;
}
export interface ContainmentRecord {
  id: string;
  node_id: string;
  position: number;
  record_id: string;
  record_type: StoryServer_1080;
  role: StoryServer_1085;
  story_id: string;
  [k: string]: unknown;
}
export interface StateItemPayload {
  branch_predicate?: StoryServer_925;
  fact_id?: StoryServer_91;
  id: string;
  kind: StoryServer_1108;
  mode?: StoryServer_949;
  target_flow_id?: StoryServer_91;
  [k: string]: unknown;
}
export interface StateBranchOption {
  branch_condition?: BranchCondition;
  fact_id?: StoryServer_91;
  expressions?: StoryServer_954;
  description: string;
  id: string;
  target_flow_id: string;
  title: string;
  [k: string]: unknown;
}
export interface StoryPerson {
  avatar_relationship?: RelationshipSettings;
  relationships?: StoryServer_1118ByKey;
  code?: StoryServer_91;
  avatar: PersonAvatar;
  biography: StoryServer_1120;
  description: string;
  display_name: string;
  id: string;
  image_data: string;
  image_source: StoryServer_1121;
  mode: StoryServer_1128;
  name: string;
  regard: number;
  title: string;
  [k: string]: unknown;
}
export interface RelationshipSettings {
  dislike_friction?: StoryServer_122;
  initial: number;
  like_friction?: StoryServer_122;
  maximum: number;
  minimum: number;
  [k: string]: unknown;
}
export interface StoryServer_1118ByKey {
  [k: string]: RelationshipSettings;
}
export interface PersonAvatar {
  background: string;
  eyes: StoryServer_249;
  glasses: StoryServer_254;
  hair: StoryServer_265;
  hair_color: string;
  mouth: StoryServer_270;
  nose: StoryServer_275;
  shirt: StoryServer_280;
  shirt_color: string;
  skin: string;
  [k: string]: unknown;
}
export interface BiographyField {
  id: string;
  label: string;
  multiline: boolean;
  value: string;
  [k: string]: unknown;
}
export interface StoryPlace {
  address: string;
  board_ids: StoryServer_136;
  content_ids: StoryServer_136;
  coordinates: StoryServer_1132;
  description: string;
  id: string;
  images: StoryServer_136;
  kind: StoryServer_1133;
  map_coordinates: StoryServer_1132;
  map_image: string;
  name: string;
  parent_id: string;
  primary_image?: StoryServer_91;
  title: string;
  [k: string]: unknown;
}
export interface Conversation {
  fonts?: PlayerFonts;
  content_id?: StoryServer_91;
  kind?: StoryServer_1143;
  target_id?: StoryServer_91;
  id: string;
  statements: StoryServer_1144;
  title: string;
  [k: string]: unknown;
}
export interface CarryingCapacity {
  max_volume: StoryServer_89;
  max_weight: StoryServer_89;
  person_id: string;
  [k: string]: unknown;
}
export interface ItemInstance {
  content_id: StoryServer_135;
  edition: string;
  id: string;
  item_type_id: string;
  name: string;
  person_id: StoryServer_135;
  place_id: StoryServer_135;
  shop_id: StoryServer_135;
  [k: string]: unknown;
}
export interface ItemType {
  base_price: number;
  description: string;
  id: string;
  image_data: string;
  title: string;
  volume: number;
  weight: number;
  [k: string]: unknown;
}
export interface RoleSelling {
  buy_enabled: boolean;
  person_id: StoryServer_135;
  profiles: StoryServer_1161;
  sell_enabled: boolean;
  shop_id: StoryServer_135;
  trade_cutoff: StoryServer_89;
  buy_rate: number;
  sell_rate: number;
  [k: string]: unknown;
}
export interface SellingProfile {
  id: string;
  relationship: number;
  buy_rate: number;
  sell_rate: number;
  [k: string]: unknown;
}
export interface StoryShop {
  content_id: StoryServer_135;
  description: string;
  id: string;
  place_id: StoryServer_135;
  title: string;
  [k: string]: unknown;
}
export interface StoryServerStoriesControllerEditRequest {
  path: {
    id: string;
  };
  body: {
    base_revision: number;
    actor_id?: string;
    idempotency_key: string;
    /**
     * @maxItems 10000
     */
    changes: {
      resource_id: string;
      resource_type:
        | "story"
        | "containment_nodes"
        | "containment_records"
        | "contents"
        | "pages"
        | "references"
        | "facts"
        | "people"
        | "places"
        | "conversations"
        | "state_items"
        | "state_rules"
        | "state_options"
        | "actions"
        | "image_catalog"
        | "item_types"
        | "item_instances"
        | "shops"
        | "carrying_capacities"
        | "role_selling";
      operation: "put" | "delete";
      expected_revision: number;
      set?: {
        [k: string]: unknown;
      };
      unset?: string[];
      [k: string]: unknown;
    }[];
    [k: string]: unknown;
  };
}
export interface StoryServerStoriesControllerEditResponse {
  actor_id: string;
  story_id: string;
  deleted_ids: StoryServer_136;
  resources: StoryServer_1255;
  revision: number;
  [k: string]: unknown;
}
export interface StudioResource {
  complete: boolean;
  deleted?: StoryServer_128;
  entity_revision: number;
  data: Record<string, unknown>;
  id: string;
  resource_id: string;
  resource_type: StoryServer_1322;
  revision: number;
  [k: string]: unknown;
}
export interface StoryServerStoriesControllerImageRequest {
  path: {
    id: string;
    type: string;
    image_id: string;
  };
  query?: {
    slot?: "display" | "source";
    path?: string;
    v?: string;
  };
  headers?: {
    "If-None-Match"?: string;
  };
}
export interface StoryServerStoriesControllerQueryRequest {
  path: {
    id: string;
  };
  query: {
    route:
      | "flow"
      | "facts"
      | "state"
      | "people"
      | "places"
      | "conversations"
      | "inventory"
      | "actions"
      | "page"
      | "place"
      | "catalog"
      | "images";
    node_id?: string;
    record_id?: string;
  };
}
export interface StoryServerStoriesControllerQueryResponse {
  actor_id: string;
  story_id: string;
  resources: StoryServer_1255;
  revision: number;
  query: StudioQuery;
  complete_nodes: StoryServer_136;
  [k: string]: unknown;
}
export interface StudioQuery {
  route: StoryServer_2019;
  node_id?: StoryServer_91;
  record_id?: StoryServer_91;
  [k: string]: unknown;
}
export interface StoryServerStoriesControllerReadRequest {
  path: {
    id: string;
  };
}
export interface StoryServerStoriesControllerReadResponse {
  actor_id: string;
  document: StoryDocument;
  [k: string]: unknown;
}
export interface StoryServerStoriesControllerSaveRequest {
  path: {
    id: string;
  };
  body: {
    actor_id?: string;
    base_revision: number;
    document: StoryDocument;
    idempotency_key?: string;
    [k: string]: unknown;
  };
}
export interface StoryServerStoriesControllerSaveResponse {
  document: StoryDocument;
  revision: number;
  [k: string]: unknown;
}
export interface StoryServerStoriesControllerInitializeRequest {
  path: {
    id: string;
  };
}
export interface StoryServer_2066 {
  document: StoryDocument;
  [k: string]: unknown;
}
export interface StoryServer_2067 {
  document: StoryDocument;
  revision: number;
  [k: string]: unknown;
}
export interface StoryServerPlayerControllerReadRequest {
  path: {
    story_id: string;
    user_id: string;
  };
  query?: {
    /**
     * Clamped to 5 for content, 12 for history.
     */
    count?: number;
    from?: number;
    prefetch?: "1";
  };
  headers?: {
    "If-Match"?: string;
  };
}
export interface StoryServerPlayerControllerReadResponse {
  prefetch?: StoryServer_128;
  session?: PlayerSnapshot;
  content: StoryServer_392;
  count: number;
  from: number;
  next_from: StoryServer_89;
  story_title: string;
  [k: string]: unknown;
}
export interface PlayerSnapshot {
  inventory?: StoryServer_201;
  shops?: StoryServer_204;
  available_actions: StoryServer_207;
  mode: StoryServer_287;
  revision: number;
  run_actions: StoryServer_207;
  run_id: string;
  summary: SessionSummary;
  unresolved_conditions: StoryServer_297;
  [k: string]: unknown;
}
export interface PlayerInventoryItem {
  edition: string;
  id: string;
  image: string;
  title: string;
  volume: number;
  weight: number;
  [k: string]: unknown;
}
export interface StoryServer_203 {
  description: string;
  id: string;
  title: string;
  [k: string]: unknown;
}
export interface PlayerAction {
  amount?: StoryServer_90;
  label?: StoryServer_91;
  id: string;
  kind: StoryServer_227;
  options?: StoryServer_229;
  [k: string]: unknown;
}
export interface PlayerAvatar {
  gender?: StoryServer_240;
  avatar?: PersonAvatar;
  code: string;
  description: string;
  id: string;
  image?: StoryServer_91;
  title: string;
  [k: string]: unknown;
}
export interface SessionSummary {
  facts?: StoryServer_290;
  avatar: StoryServer_293;
  ending: StoryServer_295;
  steps: number;
  [k: string]: unknown;
}
export interface StoryServer_289 {
  id: string;
  title: string;
  value: StoryServer_292;
  [k: string]: unknown;
}
export interface StoryServer_294 {
  id: StoryServer_135;
  title: string;
  [k: string]: unknown;
}
export interface StoryServer_296 {
  id: string;
  kind: "avatar";
  [k: string]: unknown;
}
export interface ContentUnit {
  content: StoryServer_393;
  page: StoryServer_135;
  step: number;
  type: StoryServer_383;
  [k: string]: unknown;
}
export interface StoryServer_393 {
  default_styles?: Partial6;
  choices: StoryServer_395;
  fonts?: PlayerFonts;
  id?: StoryServer_91;
  image?: StoryServer_91;
  image_height?: StoryServer_122;
  image_width?: StoryServer_122;
  image_max_height?: StoryServer_122;
  message?: StoryServer_91;
  place?: StoryServer_404;
  player_layouts?: StoryServer_406;
  speech?: ConversationSpeech;
  text?: RichText;
  title?: StoryServer_91;
  [k: string]: unknown;
}
export interface Choice {
  image?: StoryServer_91;
  image_alt?: StoryServer_91;
  id: string;
  text: RichText;
  [k: string]: unknown;
}
export interface RichText {
  root: TextNode;
  [k: string]: unknown;
}
export interface TextNode {
  children?: StoryServer_398;
  type: string;
  /**
   * Unconstrained at the TypeScript boundary; see runtime validation in this operation’s contract trace.
   */
  [k: string]:
    | {
        [k: string]: unknown;
      }
    | StoryServer_398
    | string
    | undefined;
}
export interface Place {
  description: string;
  images: StoryServer_136;
  name: string;
  title: string;
  [k: string]: unknown;
}
export interface ConversationSpeech {
  avatar?: PersonAvatar;
  conversation_id: string;
  gender?: StoryServer_240;
  image?: StoryServer_91;
  speaker: string;
  speaker_id: string;
  speaker_index?: StoryServer_122;
  text: RichText;
  [k: string]: unknown;
}
export interface StoryServerPlayerControllerAdvanceRequest {
  path: {
    story_id: string;
    user_id: string;
  };
  query?: {
    /**
     * Clamped to 5 for content, 12 for history.
     */
    count?: number;
    from?: number;
    prefetch?: "1";
  };
  headers?: {
    "If-Match"?: string;
  };
  body: {
    choice: string;
  };
}
export interface StoryServerPlayerControllerAdvanceResponse {
  prefetch?: StoryServer_128;
  session?: PlayerSnapshot;
  content: StoryServer_392;
  count: number;
  from: number;
  next_from: StoryServer_89;
  story_title: string;
  [k: string]: unknown;
}
export interface StoryServerPlayerControllerCommandRequest {
  path: {
    story_id: string;
    user_id: string;
  };
  query?: {
    /**
     * Clamped to 5 for content, 12 for history.
     */
    count?: number;
    from?: number;
    prefetch?: "1";
  };
  headers?: {
    "If-Match"?: string;
  };
  body: {
    action_id: string;
    expected_revision: number;
    request_id: string;
    input?: {
      avatar_id: string;
    };
  };
}
export interface StoryServerPlayerControllerCommandResponse {
  prefetch?: StoryServer_128;
  session?: PlayerSnapshot;
  content: StoryServer_392;
  count: number;
  from: number;
  next_from: StoryServer_89;
  story_title: string;
  [k: string]: unknown;
}
export interface StoryServerPlayerControllerHistoryRequest {
  path: {
    story_id: string;
    user_id: string;
  };
  query?: {
    /**
     * Clamped to 5 for content, 12 for history.
     */
    count?: number;
    from?: number;
    prefetch?: "1";
  };
  headers?: {
    "If-Match"?: string;
  };
}
export interface StoryServerPlayerControllerHistoryResponse {
  content: StoryServer_416;
  count: number;
  from: number;
  steps: number;
  total: number;
  [k: string]: unknown;
}
export interface HistoryEntry {
  content: StoryServer_417;
  page: StoryServer_135;
  step: number;
  type: StoryServer_383;
  [k: string]: unknown;
}
export interface StoryServer_417 {
  text: string;
  thumb_image?: StoryServer_91;
  title: string;
  [k: string]: unknown;
}
export interface StoryServerReaderControllerSessionRequest {
  path: {
    story_id: string;
  };
}
export interface StoryServerReaderControllerSessionResponse {
  user: StoryServer_2610;
  [k: string]: unknown;
}
export interface StoryServer_2610 {
  id: string;
  [k: string]: unknown;
}
export interface StoryServerReaderControllerRead_0ReadRequest {
  path: {
    story_id: string;
    user_id: string;
  };
  query?: {
    /**
     * Clamped to 5 for content, 12 for history.
     */
    count?: number;
    from?: number;
    prefetch?: "1";
    delivery?: "s3";
  };
  headers?: {
    "If-Match"?: string;
  };
}
export interface StoryServerReaderControllerRead_0ReadResponse {
  prefetch?: StoryServer_128;
  session?: PlayerSnapshot;
  content: StoryServer_392;
  count: number;
  from: number;
  next_from: StoryServer_89;
  story_title: string;
  [k: string]: unknown;
}
export interface StoryServerReaderControllerRead_0AdvanceRequest {
  path: {
    story_id: string;
    user_id: string;
  };
  query?: {
    /**
     * Clamped to 5 for content, 12 for history.
     */
    count?: number;
    from?: number;
    prefetch?: "1";
    delivery?: "s3";
  };
  headers?: {
    "If-Match"?: string;
  };
  body: {
    choice: string;
  };
}
export interface StoryServerReaderControllerRead_0AdvanceResponse {
  prefetch?: StoryServer_128;
  session?: PlayerSnapshot;
  content: StoryServer_392;
  count: number;
  from: number;
  next_from: StoryServer_89;
  story_title: string;
  [k: string]: unknown;
}
export interface StoryServerReaderControllerRead_1CommandRequest {
  path: {
    story_id: string;
    user_id: string;
  };
  query?: {
    /**
     * Clamped to 5 for content, 12 for history.
     */
    count?: number;
    from?: number;
    prefetch?: "1";
    delivery?: "s3";
  };
  headers?: {
    "If-Match"?: string;
  };
  body: {
    action_id: string;
    expected_revision: number;
    request_id: string;
    input?: {
      avatar_id: string;
    };
  };
}
export interface StoryServerReaderControllerRead_1CommandResponse {
  prefetch?: StoryServer_128;
  session?: PlayerSnapshot;
  content: StoryServer_392;
  count: number;
  from: number;
  next_from: StoryServer_89;
  story_title: string;
  [k: string]: unknown;
}
export interface StoryServerReaderControllerRead_1HistoryRequest {
  path: {
    story_id: string;
    user_id: string;
  };
  query?: {
    /**
     * Clamped to 5 for content, 12 for history.
     */
    count?: number;
    from?: number;
    prefetch?: "1";
    delivery?: "s3";
  };
  headers?: {
    "If-Match"?: string;
  };
}
export interface StoryServerReaderControllerRead_1HistoryResponse {
  content: StoryServer_416;
  count: number;
  from: number;
  steps: number;
  total: number;
  [k: string]: unknown;
}
export interface StoryServerReaderControllerImageRequest {
  path: {
    story_id: string;
    type: string;
    image_id: string;
  };
  query?: {
    slot?: "display" | "source";
    path?: string;
    v?: string;
  };
}
export interface StoryServerCollectionControllerOpalfernRequest {}
export interface StoryServerCollectionControllerOpalfernResponse {
  intro_story_id: string;
  stories: StoryServer_3040;
  [k: string]: unknown;
}
export interface StoryServer_2947 {
  id: string;
  title: string;
  [k: string]: unknown;
}
export interface StoryServerPublicationControllerCaptureRequest {
  path: {
    story_id: string;
    edition_id: string;
  };
}
export interface StoryServerPublicationControllerCaptureResponse {
  edition_id: string;
  revision: number;
  [k: string]: unknown;
}
export interface StoryServerAccessControllerReadRequest {
  path: {
    story_id: string;
  };
}
export interface StoryServerAccessControllerReadResponse {
  revision: number;
  mode: "unrestricted" | "targeted";
  grants: {
    id: string;
    label: string;
    origin: string;
    [k: string]: unknown;
  }[];
  [k: string]: unknown;
}
export interface StoryServerAccessControllerEditRequest {
  path: {
    story_id: string;
  };
  body: {
    revision: number;
    change:
      | {
          operation: "mode";
          mode: "unrestricted" | "targeted";
          [k: string]: unknown;
        }
      | {
          operation: "create";
          label: string;
          origin?: string;
          [k: string]: unknown;
        }
      | {
          operation: "revoke";
          grant_id: string;
          [k: string]: unknown;
        };
    [k: string]: unknown;
  };
}
export interface StoryServerAccessControllerEditResponse {
  revision: number;
  mode: "unrestricted" | "targeted";
  grants: {
    id: string;
    label: string;
    origin: string;
    [k: string]: unknown;
  }[];
  /**
   * Only present when a new grant is created; shown once.
   */
  token?: string;
  [k: string]: unknown;
}
export interface StoryServerDeliveryControllerReadRequest {
  path: {
    story_id: string;
  };
}
export interface StoryServerDeliveryControllerReadResponse {
  edition_id: string;
  story_id: string;
  title: string;
  [k: string]: unknown;
}
export interface StoryServerAuthorTokensControllerListRequest {
  path: {
    story_id: string;
  };
}
export interface StoryServerAuthorTokensControllerListResponse {
  tokens: StoryServer_3130;
  [k: string]: unknown;
}
export interface AuthorTokenSummary {
  created_at: string;
  expires_at: string;
  id: string;
  label: string;
  [k: string]: unknown;
}
export interface StoryServerAuthorTokensControllerCreateRequest {
  path: {
    story_id: string;
  };
  body: {
    hours: 1 | 8 | 24;
    /**
     * Trimmed label must contain 1–100 characters.
     */
    label: string;
    [k: string]: unknown;
  };
}
export interface StoryServerAuthorTokensControllerCreateResponse {
  created_at: string;
  expires_at: string;
  id: string;
  label: string;
  token: string;
  [k: string]: unknown;
}
export interface StoryServerAuthorTokensControllerRevokeRequest {
  path: {
    story_id: string;
    token_id: string;
  };
}
export interface StoryServerAuthorTokensControllerRevokeResponse {
  tokens: StoryServer_3130;
  [k: string]: unknown;
}
