package com.divudi.adapters.out.legacy.service;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Propagation;
import org.springframework.transaction.annotation.Transactional;

import com.divudi.bean.common.ConfigOptionApplicationController;
import com.divudi.domain.core.data.OptionScope;
import com.divudi.domain.core.data.OptionValueType;
import com.divudi.domain.core.data.dto.admissioncharge.AdmissionChargeItemCreateRequestDTO;
import com.divudi.domain.core.data.dto.admissioncharge.AdmissionChargeItemDTO;
import com.divudi.domain.core.data.dto.admissioncharge.AdmissionChargeItemPageDTO;
import com.divudi.domain.core.data.dto.admissioncharge.AdmissionChargeItemUpdateRequestDTO;
import com.divudi.core.entity.AiMessage;
import com.divudi.core.entity.ApiKey;
import com.divudi.core.entity.ConfigOption;
import com.divudi.core.entity.WebUser;
import com.divudi.adapters.out.legacy.core.facade.ApiKeyFacade;
import com.divudi.adapters.out.legacy.core.facade.ConfigOptionFacade;
import com.divudi.adapters.out.legacy.service.inward.AdmissionChargeApiService;
import com.divudi.domain.service.inward.AdmissionChargeValidationException;
import jakarta.json.Json;
import jakarta.json.JsonArray;
import jakarta.json.JsonArrayBuilder;
import jakarta.json.JsonObject;
import jakarta.json.JsonReader;
import java.io.Serializable;
import java.io.StringReader;
import java.net.URI;
import java.net.URLEncoder;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import java.nio.charset.StandardCharsets;
import java.time.Duration;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.logging.Level;
import java.util.logging.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

@Service
@Transactional(propagation = Propagation.REQUIRED)
public class AnthropicApiService implements Serializable {

    private static final Logger LOG = Logger.getLogger(AnthropicApiService.class.getName());

    private static final long serialVersionUID = 1L;

    private static final String GITHUB_RAW_BASE = "https://raw.githubusercontent.com/hmislk/hmis/";

    private static final String GITHUB_SEARCH_API = "https://api.github.com/search/code";

    private static final int MAX_TOOL_ITERATIONS = 10;

    private static final int MAX_FILE_CONTENT_CHARS = 8000;

    @Autowired
    @Lazy
    private ConfigOptionFacade configOptionFacade;

    @Autowired
    @Lazy
    private ApiKeyFacade apiKeyFacade;

    private final ConfigOptionApplicationController configOptionApplicationController;

    @Autowired
    @Lazy
    private AdmissionChargeApiService admissionChargeApiService;

    public AnthropicApiService(ConfigOptionApplicationController configOptionApplicationController) {
        this.configOptionApplicationController = configOptionApplicationController;
    }

    // TODO(body: retention_calls_stubbed_member:executeToolCall)
    public AnthropicResponse sendMessage(String apiKey, String model, int maxTokens, String systemPrompt, List<AiMessage> conversationHistory, String userMessage, String attachmentBase64, String attachmentMimeType, String githubToken, String githubBranch, String hmisBaseUrl, String hmisApiKey) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for sendMessage — see lower::lir's module docs");
    }

    public AnthropicResponse sendMessage(String apiKey, String model, int maxTokens, String systemPrompt, List<AiMessage> conversationHistory, String userMessage, String attachmentBase64, String attachmentMimeType, String githubToken, String githubBranch) {
        return sendMessage(apiKey, model, maxTokens, systemPrompt, conversationHistory, userMessage, attachmentBase64, attachmentMimeType, githubToken, githubBranch, "", "");
    }

    public AnthropicResponse sendMessage(String apiKey, String model, int maxTokens, String systemPrompt, List<AiMessage> conversationHistory, String userMessage, String attachmentBase64, String attachmentMimeType) {
        return sendMessage(apiKey, model, maxTokens, systemPrompt, conversationHistory, userMessage, attachmentBase64, attachmentMimeType, "", "development", "", "");
    }

    private JsonArray buildToolsArray() {
        JsonObject searchCodeTool = Json.createObjectBuilder().add("name", "search_github_code").add("description", "Search the hmislk/hmis GitHub repository for source files matching a keyword query. " + "Use this to find relevant Java classes, XHTML pages, or configuration keys related to a user's question.").add("input_schema", Json.createObjectBuilder().add("type", "object").add("properties", Json.createObjectBuilder().add("query", Json.createObjectBuilder().add("type", "string").add("description", "Search keywords, class names, field names, etc.")).add("extension", Json.createObjectBuilder().add("type", "string").add("description", "Optional file extension filter, e.g. 'java' or 'xhtml'. Omit to search all files."))).add("required", Json.createArrayBuilder().add("query"))).build();
        JsonObject fetchFileTool = Json.createObjectBuilder().add("name", "fetch_github_file").add("description", "Fetch the full content of a specific file from the hmislk/hmis GitHub repository. " + "Use this after search_github_code to read the actual source code or XHTML of a matched file.").add("input_schema", Json.createObjectBuilder().add("type", "object").add("properties", Json.createObjectBuilder().add("path", Json.createObjectBuilder().add("type", "string").add("description", "Repository-relative file path, e.g. 'src/main/webapp/inward/inward_admission.xhtml'")).add("branch", Json.createObjectBuilder().add("type", "string").add("description", "Branch name. Defaults to the configured branch if omitted."))).add("required", Json.createArrayBuilder().add("path"))).build();
        JsonObject searchConfigTool = Json.createObjectBuilder().add("name", "search_config_options").add("description", (("Search the live HMIS application configuration options by keyword. " + "Returns matching config keys, their types, and current values. ") + "Use this to find and explain configuration that controls system behaviour. ") + "Sensitive values (API keys, passwords, tokens) are automatically masked.").add("input_schema", Json.createObjectBuilder().add("type", "object").add("properties", Json.createObjectBuilder().add("keyword", Json.createObjectBuilder().add("type", "string").add("description", "Keyword to search in config option keys (case-insensitive)"))).add("required", Json.createArrayBuilder().add("keyword"))).build();
        JsonObject manageConfigOptionTool = Json.createObjectBuilder().add("name", "manage_config_option").add("description", ((("Read or update a single HMIS application configuration option by its exact key. " + "Use GET to read the current value; use PUT to update it (flushes in-memory cache immediately). ") + "The option must already exist — this tool does not create new keys. ") + "Sensitive values (API keys, passwords, tokens) are masked on reads. ") + "Use search_config_options first if you need to discover the exact key name.").add("input_schema", Json.createObjectBuilder().add("type", "object").add("properties", Json.createObjectBuilder().add("method", Json.createObjectBuilder().add("type", "string").add("enum", Json.createArrayBuilder().add("GET").add("PUT")).add("description", "HTTP method: GET to read, PUT to update")).add("key", Json.createObjectBuilder().add("type", "string").add("description", "Exact config option key (case-sensitive)")).add("value", Json.createObjectBuilder().add("type", "string").add("description", "New value (required for PUT)"))).add("required", Json.createArrayBuilder().add("method").add("key"))).build();
        JsonObject admissionNumberTool = Json.createObjectBuilder().add("name", "manage_admission_number_counter").add("description", ((((("View or reset the BHT/OPD-card admission-number sequence counter for an admission type. " + "Use GET to check the current counter and next number. Use PUT only when staff have manually ") + "corrected a printed BHT/OPD-card number and confirmed what the next number should be. ") + "This resets a live, shared numbering sequence used by all staff admitting patients under ") + "this admission type — before calling PUT, always state the current last/next number (from ") + "GET) and the requested new last/next number back to the user, and wait for their explicit ") + "confirmation in the same conversation. Never call PUT speculatively or without that confirmation.").add("input_schema", Json.createObjectBuilder().add("type", "object").add("properties", Json.createObjectBuilder().add("method", Json.createObjectBuilder().add("type", "string").add("enum", Json.createArrayBuilder().add("GET").add("PUT")).add("description", "HTTP method: GET to view, PUT to reset")).add("admissionTypeId", Json.createObjectBuilder().add("type", "string").add("description", "Numeric AdmissionType ID. Required.")).add("institutionId", Json.createObjectBuilder().add("type", "string").add("description", "Numeric Institution ID (optional, only relevant if institution-based numbering is enabled).")).add("lastAdmissionNumber", Json.createObjectBuilder().add("type", "string").add("description", "The corrected last-used number. Required for PUT; the next generated number will be this + 1.")).add("expectedLastAdmissionNumber", Json.createObjectBuilder().add("type", "string").add("description", "Required for PUT. The lastAdmissionNumber value most recently observed via GET — used as a compare-and-set precondition so the reset is rejected (409) if the counter changed since it was read."))).add("required", Json.createArrayBuilder().add("method").add("admissionTypeId"))).build();
        JsonObject admissionSearchTool = Json.createObjectBuilder().add("name", "search_admissions").add("description", ((("Search or list hospital admissions. Unlike the inward payment worklist, this is " + "not scoped to unpaid/open admissions — it can list all currently active ") + "(not-discharged) admissions, or find a patient's past or current admissions by ") + "BHT number, name, MRN/PHN, phone, or NIC. All parameters are optional; omitting ") + "status defaults to currently-admitted (not-discharged) patients only.").add("input_schema", Json.createObjectBuilder().add("type", "object").add("properties", Json.createObjectBuilder().add("status", Json.createObjectBuilder().add("type", "string").add("enum", Json.createArrayBuilder().add("ADMITTED_BUT_NOT_DISCHARGED").add("DISCHARGED_BUT_FINAL_BILL_NOT_COMPLETED").add("DISCHARGED_AND_FINAL_BILL_COMPLETED").add("ANY_STATUS")).add("description", "Admission status filter. Default ADMITTED_BUT_NOT_DISCHARGED (currently active patients). Use ANY_STATUS to search past admissions too.")).add("bhtNo", Json.createObjectBuilder().add("type", "string").add("description", "Bed Head Ticket number (partial match).")).add("patientName", Json.createObjectBuilder().add("type", "string").add("description", "Patient name (partial match).")).add("mrn", Json.createObjectBuilder().add("type", "string").add("description", "Patient MRN/PHN or patient code (exact match).")).add("phone", Json.createObjectBuilder().add("type", "string").add("description", "Patient or guardian phone/mobile number (exact match).")).add("nic", Json.createObjectBuilder().add("type", "string").add("description", "Patient NIC/passport number (exact match).")).add("admissionTypeId", Json.createObjectBuilder().add("type", "string").add("description", "Numeric AdmissionType ID filter.")).add("institutionId", Json.createObjectBuilder().add("type", "string").add("description", "Numeric Institution ID filter.")).add("departmentId", Json.createObjectBuilder().add("type", "string").add("description", "Numeric Department ID filter.")).add("fromDate", Json.createObjectBuilder().add("type", "string").add("description", "Admission date range start, format yyyy-MM-dd HH:mm:ss. Must be supplied together with toDate.")).add("toDate", Json.createObjectBuilder().add("type", "string").add("description", "Admission date range end, format yyyy-MM-dd HH:mm:ss. Must be supplied together with fromDate.")).add("page", Json.createObjectBuilder().add("type", "string").add("description", "Page number, default 1.")).add("size", Json.createObjectBuilder().add("type", "string").add("description", "Page size, default 50, max 200."))).add("required", Json.createArrayBuilder())).build();
        JsonObject clinicalMetadataTool = Json.createObjectBuilder().add("name", "manage_clinical_metadata").add("description", (("Create, list, update, or delete EMR clinical metadata entries (symptoms, signs, diagnoses, " + "procedures, plans, vocabularies, and clinical entities such as race, religion, blood_group, ") + "civil_status, employment, relationship). ") + "Use this when the user wants to add, search, modify, or remove clinical master data.").add("input_schema", Json.createObjectBuilder().add("type", "object").add("properties", Json.createObjectBuilder().add("method", Json.createObjectBuilder().add("type", "string").add("enum", Json.createArrayBuilder().add("GET").add("POST").add("PUT").add("DELETE")).add("description", "HTTP method: GET=list, POST=create, PUT=update, DELETE=soft-delete")).add("type", Json.createObjectBuilder().add("type", "string").add("description", "Metadata type: symptom, sign, diagnosis, procedure, plan, vocabulary, race, religion, blood_group, civil_status, employment, relationship. Required for GET and POST.")).add("id", Json.createObjectBuilder().add("type", "string").add("description", "Record ID as a string. Required for PUT and DELETE.")).add("name", Json.createObjectBuilder().add("type", "string").add("description", "Name of the entry. Required for POST; optional for PUT.")).add("code", Json.createObjectBuilder().add("type", "string").add("description", "Short code for the entry (optional).")).add("description", Json.createObjectBuilder().add("type", "string").add("description", "Description of the entry (optional).")).add("query", Json.createObjectBuilder().add("type", "string").add("description", "Text filter for GET (optional).")).add("page", Json.createObjectBuilder().add("type", "string").add("description", "Page number for GET, default 0 (optional).")).add("size", Json.createObjectBuilder().add("type", "string").add("description", "Page size for GET, default 20 (optional)."))).add("required", Json.createArrayBuilder().add("method"))).build();
        JsonObject itemRequestTool = Json.createObjectBuilder().add("name", "manage_item_requests").add("description", (((("Submit, look up, list, or cancel item/service requests against a patient's active BHT " + "(meals like Breakfast/Lunch/Dinner, and stock items like Water Bottle/Tea/Milk/Sugar). ") + "Use POST to submit a new request. Use GET with id to poll a single request's status ") + "(PENDING, APPROVED, REJECTED, CANCELLED). Use GET without id to list/search requests. ") + "Use PUT to cancel a still-PENDING request. Approval/rejection happen only in-app via the ") + "department's JSF approval queue and are NOT available through this tool.").add("input_schema", Json.createObjectBuilder().add("type", "object").add("properties", Json.createObjectBuilder().add("method", Json.createObjectBuilder().add("type", "string").add("enum", Json.createArrayBuilder().add("GET").add("POST").add("PUT")).add("description", "HTTP method: GET=fetch/list, POST=submit new request, PUT=cancel")).add("id", Json.createObjectBuilder().add("type", "string").add("description", "Request ID as a string. Required for GET-single and PUT (cancel).")).add("bhtNo", Json.createObjectBuilder().add("type", "string").add("description", "Patient's active BHT number. Required for POST.")).add("targetDepartmentId", Json.createObjectBuilder().add("type", "string").add("description", "Department ID the request is routed to for approval. Required for POST; optional filter for GET-list.")).add("comments", Json.createObjectBuilder().add("type", "string").add("description", "Optional comments for the request (POST).")).add("linesJson", Json.createObjectBuilder().add("type", "string").add("description", "JSON array of request lines for POST, e.g. [{\"itemId\":123,\"qty\":2}]")).add("reason", Json.createObjectBuilder().add("type", "string").add("description", "Reason for cancellation. Used with PUT.")).add("status", Json.createObjectBuilder().add("type", "string").add("description", "Filter GET-list by status: PENDING, APPROVED, REJECTED, CANCELLED (optional).")).add("fromDate", Json.createObjectBuilder().add("type", "string").add("description", "Filter GET-list from date, format yyyy-MM-dd (optional).")).add("toDate", Json.createObjectBuilder().add("type", "string").add("description", "Filter GET-list to date, format yyyy-MM-dd (optional).")).add("limit", Json.createObjectBuilder().add("type", "string").add("description", "Max rows to return for GET-list (optional)."))).add("required", Json.createArrayBuilder().add("method"))).build();
        JsonObject collectingCentreFeesTool = Json.createObjectBuilder().add("name", "manage_collecting_centre_fees").add("description", ((((("List, create, update, retire, or recalculate item fees for a collecting centre. " + "Use GET to list active fees for a centre (institutionId required). ") + "Use POST to add a new fee (collectingCentreId, itemId, name, feeType, fee required). ") + "Use PUT to update a fee (feeId required). ") + "Use DELETE_ONE to soft-retire a single fee (feeId required). ") + "Use DELETE_ALL to retire all active fees for a collecting centre (institutionId required). ") + "Use RECALCULATE to refresh item totals after bulk changes (institutionId required).").add("input_schema", Json.createObjectBuilder().add("type", "object").add("properties", Json.createObjectBuilder().add("method", Json.createObjectBuilder().add("type", "string").add("enum", Json.createArrayBuilder().add("GET").add("POST").add("PUT").add("DELETE_ONE").add("DELETE_ALL").add("RECALCULATE")).add("description", "Operation: GET=list, POST=create, PUT=update, DELETE_ONE=retire single fee, DELETE_ALL=retire all fees for CC, RECALCULATE=refresh item totals")).add("institutionId", Json.createObjectBuilder().add("type", "string").add("description", "Collecting centre institution ID. Required for GET, DELETE_ALL, RECALCULATE.")).add("feeId", Json.createObjectBuilder().add("type", "string").add("description", "Fee ID. Required for PUT and DELETE_ONE.")).add("collectingCentreId", Json.createObjectBuilder().add("type", "string").add("description", "Collecting centre institution ID for POST (body field).")).add("itemId", Json.createObjectBuilder().add("type", "string").add("description", "Item (service/investigation) ID. Required for POST.")).add("name", Json.createObjectBuilder().add("type", "string").add("description", "Fee name. Required for POST; optional for PUT.")).add("feeType", Json.createObjectBuilder().add("type", "string").add("description", "Fee type enum value, e.g. OwnInstitution, OtherInstitution, Referral, Staff. Required for POST; optional for PUT.")).add("fee", Json.createObjectBuilder().add("type", "string").add("description", "Local fee amount. Required for POST; optional for PUT.")).add("ffee", Json.createObjectBuilder().add("type", "string").add("description", "Foreigner fee amount. Optional; defaults to fee if omitted.")).add("departmentId", Json.createObjectBuilder().add("type", "string").add("description", "Department ID. Required for OwnInstitution/OtherInstitution/Referral fee types.")).add("discountAllowed", Json.createObjectBuilder().add("type", "string").add("description", "Whether discount is allowed: true or false. Optional.")).add("query", Json.createObjectBuilder().add("type", "string").add("description", "Filter by item name or code for GET. Optional.")).add("limit", Json.createObjectBuilder().add("type", "string").add("description", "Max results for GET, default 100. Optional.")).add("retireComments", Json.createObjectBuilder().add("type", "string").add("description", "Reason for retirement. Optional for DELETE_ONE and DELETE_ALL."))).add("required", Json.createArrayBuilder().add("method"))).build();
        JsonObject inwardDiscountMatrixTool = Json.createObjectBuilder().add("name", "manage_inward_discount_matrix").add("description", ((((((((("Manage Inward Discount Matrix entries (backs the three UI pages " + "inward_discount_matrix_service_investigation.xhtml, inward_discount_matrix_pharmacy.xhtml, ") + "and inward_discount_matrix_room_charges.xhtml). ") + "Methods: LIST (filter+list), GET (one), POST (create — rejects duplicates), ") + "PUT (update), DELETE (soft-retire). ") + "Optional creditCompanyId sets a credit-company-specific discount row; rows without creditCompanyId ") + "are the generic fallback used when no CC-specific row matches. ") + "Lookup helpers: LOOKUP_DEPARTMENTS, LOOKUP_SERVICE_CATEGORIES, ") + "LOOKUP_PHARMACEUTICAL_ITEM_CATEGORIES, LOOKUP_ADMISSION_TYPES, ") + "LOOKUP_PAYMENT_SCHEMES, LIST_PAYMENT_METHODS, LOOKUP_CREDIT_COMPANIES. ") + "Always resolve names to IDs via the lookups before POST/PUT.").add("input_schema", Json.createObjectBuilder().add("type", "object").add("properties", Json.createObjectBuilder().add("method", Json.createObjectBuilder().add("type", "string").add("enum", Json.createArrayBuilder().add("LIST").add("GET").add("POST").add("PUT").add("DELETE").add("LOOKUP_DEPARTMENTS").add("LOOKUP_SERVICE_CATEGORIES").add("LOOKUP_PHARMACEUTICAL_ITEM_CATEGORIES").add("LOOKUP_ADMISSION_TYPES").add("LOOKUP_PAYMENT_SCHEMES").add("LIST_PAYMENT_METHODS").add("LOOKUP_CREDIT_COMPANIES")).add("description", "Operation to perform.")).add("scope", Json.createObjectBuilder().add("type", "string").add("enum", Json.createArrayBuilder().add("service").add("pharmacy").add("room")).add("description", "Required for POST. Optional filter for LIST. 'room' = room charge types (room, linen, maintenance, nursing, MO, administration, medical care) optionally per room category.")).add("inwardChargeTypes", Json.createObjectBuilder().add("type", "string").add("description", "scope=room only: comma-separated InwardChargeType names, e.g. RoomCharges,LinenCharges,MaintainCharges. Required for a room POST. For LIST, a single value filters by that charge type.")).add("roomCategoryIds", Json.createObjectBuilder().add("type", "string").add("description", "scope=room only: comma-separated room category ids (see /api/inward/room-categories). Omit for all rooms; a row for a room's own category wins over an all-rooms row. For LIST, a single id filters by that room category.")).add("id", Json.createObjectBuilder().add("type", "string").add("description", "Entry id. Required for GET, PUT, DELETE.")).add("departmentId", Json.createObjectBuilder().add("type", "string").add("description", "Department id. Optional for POST/PUT/LIST.")).add("categoryId", Json.createObjectBuilder().add("type", "string").add("description", "Category id (service/investigation or pharmaceutical). Optional for POST/PUT/LIST.")).add("categoryIds", Json.createObjectBuilder().add("type", "string").add("description", "Comma-separated category ids for a bulk POST (one row per category; existing identical rows are skipped and reported). Use instead of categoryId, e.g. to apply one discount to every pharmaceutical category.")).add("admissionTypeId", Json.createObjectBuilder().add("type", "string").add("description", "AdmissionType id. Optional.")).add("paymentSchemeId", Json.createObjectBuilder().add("type", "string").add("description", "PaymentScheme id. Required for POST.")).add("paymentMethod", Json.createObjectBuilder().add("type", "string").add("description", "PaymentMethod enum name, e.g. Cash, Credit, Card. Optional.")).add("discountPercent", Json.createObjectBuilder().add("type", "string").add("description", "Discount percentage. Required for POST.")).add("query", Json.createObjectBuilder().add("type", "string").add("description", "Search text for LOOKUP_* operations. Optional.")).add("limit", Json.createObjectBuilder().add("type", "string").add("description", "Max results (1–200). Optional.")).add("creditCompanyId", Json.createObjectBuilder().add("type", "string").add("description", "Institution id of the credit company. Optional. When set, this row applies only when the admission has exactly that one credit company.")).add("retireComments", Json.createObjectBuilder().add("type", "string").add("description", "Reason for retirement. Optional for DELETE."))).add("required", Json.createArrayBuilder().add("method"))).build();
        JsonObject inwardPriceAdjustmentTool = Json.createObjectBuilder().add("name", "manage_inward_price_adjustment").add("description", (((("Manage Inward Price Adjustment (margin/service charge) matrix entries for services, investigations, and pharmacy. " + "Each row maps a gross-value price range (fromPrice, toPrice) to a margin %. ") + "Methods: LIST, GET, POST (create), PUT (update), DELETE (soft-retire). ") + "Optional creditCompanyId creates a CC-specific row; rows without creditCompanyId are the generic fallback. ") + "Lookup helpers: LOOKUP_DEPARTMENTS, LOOKUP_CATEGORIES, LIST_PAYMENT_METHODS, LOOKUP_CREDIT_COMPANIES. ") + "Always resolve names to IDs via lookups before POST/PUT.").add("input_schema", Json.createObjectBuilder().add("type", "object").add("properties", Json.createObjectBuilder().add("method", Json.createObjectBuilder().add("type", "string").add("enum", Json.createArrayBuilder().add("LIST").add("GET").add("POST").add("PUT").add("DELETE").add("LOOKUP_DEPARTMENTS").add("LOOKUP_CATEGORIES").add("LIST_PAYMENT_METHODS").add("LOOKUP_CREDIT_COMPANIES")).add("description", "Operation to perform.")).add("scope", Json.createObjectBuilder().add("type", "string").add("enum", Json.createArrayBuilder().add("service").add("pharmacy")).add("description", "Required for POST. Optional filter for LIST.")).add("id", Json.createObjectBuilder().add("type", "string").add("description", "Entry id. Required for GET, PUT, DELETE.")).add("departmentId", Json.createObjectBuilder().add("type", "string").add("description", "Department id. Optional.")).add("categoryId", Json.createObjectBuilder().add("type", "string").add("description", "Category id. Optional.")).add("paymentMethod", Json.createObjectBuilder().add("type", "string").add("description", "PaymentMethod enum name, e.g. Cash, Credit. Optional.")).add("fromPrice", Json.createObjectBuilder().add("type", "string").add("description", "Lower bound of the gross value range. Required for POST.")).add("toPrice", Json.createObjectBuilder().add("type", "string").add("description", "Upper bound of the gross value range. Required for POST.")).add("margin", Json.createObjectBuilder().add("type", "string").add("description", "Margin percentage to apply. Required for POST.")).add("creditCompanyId", Json.createObjectBuilder().add("type", "string").add("description", "Institution id of the credit company. Optional.")).add("query", Json.createObjectBuilder().add("type", "string").add("description", "Search text for LOOKUP_* operations. Optional.")).add("limit", Json.createObjectBuilder().add("type", "string").add("description", "Max results (1–200). Optional.")).add("retireComments", Json.createObjectBuilder().add("type", "string").add("description", "Reason for retirement. Optional for DELETE."))).add("required", Json.createArrayBuilder().add("method"))).build();
        JsonObject priceMatrixInwardTool = Json.createObjectBuilder().add("name", "manage_price_matrix_inward").add("description", (((("Manage Inward Price Matrix (InwardPriceAdjustment) entries with flat DTO format. " + "Each row maps a price range (fromPrice, toPrice) to a margin % and optional discount %. ") + "Methods: LIST, GET, POST (create), PUT (partial update), DELETE (soft-retire). ") + "All create/update/retire actions are audit-logged. ") + "POST returns HTTP 409 with existing id when a duplicate combination exists. ") + "Required for POST: departmentId, categoryId, margin.").add("input_schema", Json.createObjectBuilder().add("type", "object").add("properties", Json.createObjectBuilder().add("method", Json.createObjectBuilder().add("type", "string").add("enum", Json.createArrayBuilder().add("LIST").add("GET").add("POST").add("PUT").add("DELETE")).add("description", "Operation to perform.")).add("id", Json.createObjectBuilder().add("type", "string").add("description", "Entry id. Required for GET, PUT, DELETE.")).add("departmentId", Json.createObjectBuilder().add("type", "string").add("description", "Department id. Required for POST. Optional filter for LIST.")).add("categoryId", Json.createObjectBuilder().add("type", "string").add("description", "Category id. Required for POST. Optional filter for LIST.")).add("paymentMethod", Json.createObjectBuilder().add("type", "string").add("description", "PaymentMethod enum name, e.g. Cash, Credit. Optional.")).add("margin", Json.createObjectBuilder().add("type", "string").add("description", "Margin percentage. Required for POST.")).add("discountPercent", Json.createObjectBuilder().add("type", "string").add("description", "Discount percentage (default 0). Optional.")).add("fromPrice", Json.createObjectBuilder().add("type", "string").add("description", "Lower bound of the gross value range (default 0). Optional.")).add("toPrice", Json.createObjectBuilder().add("type", "string").add("description", "Upper bound of the gross value range (default 9999999999). Optional.")).add("admissionTypeId", Json.createObjectBuilder().add("type", "string").add("description", "Admission type id. Optional.")).add("creditCompanyId", Json.createObjectBuilder().add("type", "string").add("description", "Credit company institution id. Optional.")).add("limit", Json.createObjectBuilder().add("type", "string").add("description", "Max results (1-1000, default 50). Optional for LIST.")).add("retireComments", Json.createObjectBuilder().add("type", "string").add("description", "Reason for retirement. Optional for DELETE."))).add("required", Json.createArrayBuilder().add("method"))).build();
        JsonObject inwardRoomsTool = Json.createObjectBuilder().add("name", "manage_inward_rooms").add("description", (((((((("Manage inward room master data: room categories, rooms, and room facility charges (room fee configs). " + "Methods: LIST_CATEGORIES, POST_CATEGORY, PUT_CATEGORY, DELETE_CATEGORY, ") + "LIST_ROOMS, POST_ROOM, PUT_ROOM, DELETE_ROOM, ") + "LIST_CHARGES, POST_CHARGE, PUT_CHARGE, DELETE_CHARGE, ") + "LIST_TIMED_ITEMS, ADD_TIMED_ITEM, REMOVE_TIMED_ITEM (attach/detach TimedItem services that ") + "auto-bill by duration of stay alongside a room facility charge's fixed fees; id = the ") + "room facility charge id, timedItemId = the TimedItem to attach for ADD_TIMED_ITEM, ") + "id/linkId identify the attachment to remove for REMOVE_TIMED_ITEM; retireComments is ") + "optional for REMOVE_TIMED_ITEM). ") + "Always confirm with the user before creating, updating, or retiring records.").add("input_schema", Json.createObjectBuilder().add("type", "object").add("properties", Json.createObjectBuilder().add("method", Json.createObjectBuilder().add("type", "string").add("enum", Json.createArrayBuilder().add("LIST_CATEGORIES").add("GET_CATEGORY").add("POST_CATEGORY").add("PUT_CATEGORY").add("DELETE_CATEGORY").add("LIST_ROOMS").add("GET_ROOM").add("POST_ROOM").add("PUT_ROOM").add("DELETE_ROOM").add("LIST_CHARGES").add("GET_CHARGE").add("POST_CHARGE").add("PUT_CHARGE").add("DELETE_CHARGE").add("LIST_TIMED_ITEMS").add("ADD_TIMED_ITEM").add("REMOVE_TIMED_ITEM")).add("description", "Operation to perform.")).add("id", Json.createObjectBuilder().add("type", "string").add("description", "Record id. Required for PUT and DELETE methods. " + "For LIST_TIMED_ITEMS/ADD_TIMED_ITEM/REMOVE_TIMED_ITEM this is the room facility charge id.")).add("timedItemId", Json.createObjectBuilder().add("type", "string").add("description", "TimedItem id to attach. Required for ADD_TIMED_ITEM.")).add("linkId", Json.createObjectBuilder().add("type", "string").add("description", "RoomFacilityTimedItem attachment id to remove. Required for REMOVE_TIMED_ITEM.")).add("name", Json.createObjectBuilder().add("type", "string").add("description", "Name of the record. Required for POST methods.")).add("code", Json.createObjectBuilder().add("type", "string").add("description", "Short code. Optional.")).add("description", Json.createObjectBuilder().add("type", "string").add("description", "Description. Optional.")).add("roomCategoryId", Json.createObjectBuilder().add("type", "string").add("description", "Room category id. Used for POST_ROOM/PUT_ROOM and as filter for LIST_ROOMS/LIST_CHARGES.")).add("roomId", Json.createObjectBuilder().add("type", "string").add("description", "Room id. Used for POST_CHARGE/PUT_CHARGE and as filter for LIST_CHARGES.")).add("departmentId", Json.createObjectBuilder().add("type", "string").add("description", "Department id. Required for POST_CHARGE; required (non-null) when supplied on PUT_CHARGE.")).add("filled", Json.createObjectBuilder().add("type", "string").add("description", "Whether room is under construction (true/false). Optional for POST_ROOM/PUT_ROOM.")).add("svgChildView", Json.createObjectBuilder().add("type", "string").add("description", "Bed-board child-tile SVG markup for the room (issue #21592). Optional for POST_ROOM/PUT_ROOM. A Room is a leaf in the bed-board hierarchy, so it has only this child view (no parent canvas). Or use the dedicated manage_bed_board_svg tool.")).add("roomCharge", Json.createObjectBuilder().add("type", "string").add("description", "Room charge per block. Optional for POST_CHARGE/PUT_CHARGE.")).add("maintananceCharge", Json.createObjectBuilder().add("type", "string").add("description", "Maintenance charge per block. Optional.")).add("linenCharge", Json.createObjectBuilder().add("type", "string").add("description", "Linen charge per day. Optional.")).add("nursingCharge", Json.createObjectBuilder().add("type", "string").add("description", "Nursing charge per block. Optional.")).add("moCharge", Json.createObjectBuilder().add("type", "string").add("description", "MO charge per block. Optional.")).add("moChargeForAfterDuration", Json.createObjectBuilder().add("type", "string").add("description", "MO charge for after duration. Optional.")).add("adminstrationCharge", Json.createObjectBuilder().add("type", "string").add("description", "Administration charge per block. Optional.")).add("medicalCareCharge", Json.createObjectBuilder().add("type", "string").add("description", "Medical care charge per block. Optional.")).add("timedItemFeeDurationHours", Json.createObjectBuilder().add("type", "string").add("description", "Fee calculation block duration in hours. Optional.")).add("timedItemFeeOverShootHours", Json.createObjectBuilder().add("type", "string").add("description", "Over-shoot hours for last block. Optional.")).add("timedItemFeeDurationDaysForMoCharge", Json.createObjectBuilder().add("type", "string").add("description", "Duration days for MO charge calculation. Optional.")).add("timedItemFeeDurationUnit", Json.createObjectBuilder().add("type", "string").add("description", ("ONE_TIME, MINUTE, HOUR or DAY — the unit the two values above are " + "counted in. Optional; defaults to HOUR. Use DAY to charge the room per day ") + "and ONE_TIME to charge it once regardless of the length of stay.")).add("query", Json.createObjectBuilder().add("type", "string").add("description", "Search text for LIST methods. Optional.")).add("size", Json.createObjectBuilder().add("type", "string").add("description", "Max results (1–1000). Optional.")).add("retireComments", Json.createObjectBuilder().add("type", "string").add("description", "Reason for retirement. Optional for DELETE methods."))).add("required", Json.createArrayBuilder().add("method"))).build();
        JsonObject bedBoardSvgTool = Json.createObjectBuilder().add("name", "manage_bed_board_svg").add("description", ((((((((("Read and set the graphical bed-board SVG drawings (issue #21592) used by the " + "Inpatient Bed Board page. Each entity stores drawings on a shared ") + "viewBox=\"0 0 1000 600\" grid: svgParentView is the entity's own empty floor-plan ") + "canvas (shown when you navigate into it), and svgChildView is the small shape ") + "showing how this entity looks as a tile inside its parent's canvas. ") + "Sites, institutions, and departments have both views; a room (leaf) has only svgChildView. ") + "Methods: GET_SITE, SET_SITE, GET_INSTITUTION, SET_INSTITUTION, GET_DEPARTMENT, SET_DEPARTMENT, GET_ROOM, SET_ROOM. ") + "On SET, only the fields you supply are changed; pass an empty string to clear a drawing. ") + "SVG is stored verbatim and sanitised when the bed board renders it. ") + "Authoring guidance (viewBox, copy-paste examples, draw-your-own primer) is on the ") + "wiki page 'Inpatient — Bed Board'. Always confirm with the user before SET.").add("input_schema", Json.createObjectBuilder().add("type", "object").add("properties", Json.createObjectBuilder().add("method", Json.createObjectBuilder().add("type", "string").add("enum", Json.createArrayBuilder().add("GET_SITE").add("SET_SITE").add("GET_INSTITUTION").add("SET_INSTITUTION").add("GET_DEPARTMENT").add("SET_DEPARTMENT").add("GET_ROOM").add("SET_ROOM")).add("description", "Operation to perform. SITE targets /api/sites, INSTITUTION targets /api/institutions, DEPARTMENT targets /api/departments, ROOM targets /api/inward/rooms.")).add("id", Json.createObjectBuilder().add("type", "string").add("description", "Entity id (site/department/room). Required for all methods.")).add("svgParentView", Json.createObjectBuilder().add("type", "string").add("description", "Parent-canvas SVG markup. Used by SET_SITE/SET_DEPARTMENT. Ignored for rooms (a room has no parent view). Pass an empty string to clear.")).add("svgChildView", Json.createObjectBuilder().add("type", "string").add("description", "Child-tile SVG markup. Used by SET_SITE/SET_DEPARTMENT/SET_ROOM. Pass an empty string to clear."))).add("required", Json.createArrayBuilder().add("method").add("id"))).build();
        JsonObject manageInvestigationsTool = Json.createObjectBuilder().add("name", "manage_investigations").add("description", ((("Search, retrieve, create, update, activate, or deactivate investigation master records " + "(lab/diagnostic tests such as CBC, blood gas, PCR, X-ray when managed as investigations). ") + "Use GET to search by name/code/printName. Use POST to create a new investigation (returns ") + "already_exists with the existing id if a duplicate name is found). Use PUT to update metadata. ") + "Use ACTIVATE/DEACTIVATE to toggle the inactive flag.").add("input_schema", Json.createObjectBuilder().add("type", "object").add("properties", Json.createObjectBuilder().add("method", Json.createObjectBuilder().add("type", "string").add("description", "Operation: GET=search, GET_BY_ID=fetch one, POST=create, PUT=update, ACTIVATE=set inactive=false, DEACTIVATE=set inactive=true. Required.")).add("id", Json.createObjectBuilder().add("type", "string").add("description", "Investigation ID. Required for GET_BY_ID, PUT, ACTIVATE, DEACTIVATE.")).add("query", Json.createObjectBuilder().add("type", "string").add("description", "Search text matched against name, code, and printName (case-insensitive). Used with GET.")).add("inactive", Json.createObjectBuilder().add("type", "string").add("description", "Filter by active/inactive status: 'true' or 'false'. Omit to return both. Used with GET.")).add("limit", Json.createObjectBuilder().add("type", "string").add("description", "Max results to return (1–100). Defaults to 20. Used with GET.")).add("name", Json.createObjectBuilder().add("type", "string").add("description", "Investigation name. Required for POST; optional for PUT.")).add("code", Json.createObjectBuilder().add("type", "string").add("description", "Short code. Auto-generated from name if omitted on POST. Optional for PUT.")).add("printName", Json.createObjectBuilder().add("type", "string").add("description", "Print/display name shown on reports and bills. Optional.")).add("reportType", Json.createObjectBuilder().add("type", "string").add("description", "InvestigationReportType enum value (e.g. General). Optional.")).add("bypassSampleWorkflow", Json.createObjectBuilder().add("type", "string").add("description", "'true' to skip sample collection and allow direct result entry after billing. Optional.")).add("vatable", Json.createObjectBuilder().add("type", "string").add("description", "'true' to charge VAT on this investigation, 'false' to exempt it. Optional.")).add("vatPercentage", Json.createObjectBuilder().add("type", "string").add("description", "VAT percentage applied when vatable is true (e.g. '18'). Optional.")).add("categoryId", Json.createObjectBuilder().add("type", "string").add("description", "Investigation category ID (e.g. Haematology, Biochemistry). Must reference an existing category or an error is thrown. Optional for POST/PUT — alternative to categoryName.")).add("categoryName", Json.createObjectBuilder().add("type", "string").add("description", "Investigation category name. Found-or-created by name if no matching category exists. Optional for POST/PUT — alternative to categoryId.")).add("sampleId", Json.createObjectBuilder().add("type", "string").add("description", "Sample type ID (e.g. Blood, Urine). Must reference an existing sample or an error is thrown. Optional for POST/PUT — alternative to sampleName.")).add("sampleName", Json.createObjectBuilder().add("type", "string").add("description", "Sample type name. Found-or-created by name if no matching sample exists. Optional for POST/PUT — alternative to sampleId.")).add("containerId", Json.createObjectBuilder().add("type", "string").add("description", "Collection container/tube ID (e.g. EDTA Tube, Citrate Tube). Must reference an existing container or an error is thrown. Optional for POST/PUT — alternative to containerName.")).add("containerName", Json.createObjectBuilder().add("type", "string").add("description", "Collection container/tube name. Found-or-created by name if no matching container exists. Optional for POST/PUT — alternative to containerId.")).add("analyzerId", Json.createObjectBuilder().add("type", "string").add("description", "Analyzer/machine ID (e.g. Sysmex XN-1000). Must reference an existing analyzer or an error is thrown. Optional for POST/PUT — alternative to analyzerName.")).add("analyzerName", Json.createObjectBuilder().add("type", "string").add("description", "Analyzer/machine name. Found-or-created by name if no matching analyzer exists. Optional for POST/PUT — alternative to analyzerId."))).add("required", Json.createArrayBuilder().add("method"))).build();
        JsonObject manageServicesTool = Json.createObjectBuilder().add("name", "manage_services").add("description", (((("Search, retrieve, create, update, activate, or deactivate service master records " + "(billable OPD or Inward services, e.g. consultations, procedures, room charges). ") + "Use GET to search by name/code/printName, optionally filtered by serviceType or categoryId. ") + "Use POST to create a new service (returns already_exists with the existing id if a ") + "duplicate name is found). Use PUT to update metadata. ") + "Use ACTIVATE/DEACTIVATE to toggle the inactive flag.").add("input_schema", Json.createObjectBuilder().add("type", "object").add("properties", Json.createObjectBuilder().add("method", Json.createObjectBuilder().add("type", "string").add("description", "Operation: GET=search, GET_BY_ID=fetch one, POST=create, PUT=update, ACTIVATE=set inactive=false, DEACTIVATE=set inactive=true. Required.")).add("id", Json.createObjectBuilder().add("type", "string").add("description", "Service ID. Required for GET_BY_ID, PUT, ACTIVATE, DEACTIVATE.")).add("query", Json.createObjectBuilder().add("type", "string").add("description", "Search text matched against name, code, and printName (case-insensitive). Used with GET.")).add("serviceType", Json.createObjectBuilder().add("type", "string").add("description", "'OPD' or 'Inward'. Required for POST. Optional filter for GET.")).add("categoryId", Json.createObjectBuilder().add("type", "string").add("description", "Filter by service category ID. Used with GET.")).add("inactive", Json.createObjectBuilder().add("type", "string").add("description", "Filter by active/inactive status: 'true' or 'false'. Omit to return both. Used with GET.")).add("limit", Json.createObjectBuilder().add("type", "string").add("description", "Max results to return (1–100). Defaults to 20. Used with GET.")).add("name", Json.createObjectBuilder().add("type", "string").add("description", "Service name. Required for POST; optional for PUT.")).add("code", Json.createObjectBuilder().add("type", "string").add("description", "Short code. Auto-generated from name if omitted on POST. Optional for PUT.")).add("printName", Json.createObjectBuilder().add("type", "string").add("description", "Print/display name shown on reports and bills. Optional.")).add("fullName", Json.createObjectBuilder().add("type", "string").add("description", "Full descriptive name. Optional.")).add("inwardChargeType", Json.createObjectBuilder().add("type", "string").add("description", "InwardChargeType enum value. Required when serviceType=Inward on POST.")).add("vatable", Json.createObjectBuilder().add("type", "string").add("description", "'true' to charge VAT on this service, 'false' to exempt it. Optional.")).add("vatPercentage", Json.createObjectBuilder().add("type", "string").add("description", "VAT percentage applied when vatable is true (e.g. '18'). Optional."))).add("required", Json.createArrayBuilder().add("method"))).build();
        JsonObject manageItemMappingsTool = Json.createObjectBuilder().add("name", "manage_item_mappings").add("description", (((((((((("Search, create, bulk-create, or retire ItemMapping rows — which items a " + "department, an institution, or an outside-charge site may bill. Use SEARCH to ") + "list current mappings (the audit/diff primitive) filtered by at most one of ") + "department_id/institution_id/outside_charge_site_id, plus optional item_id/query. ") + "Use CREATE to map one item to exactly one target — idempotent: mapping an ") + "already-active pair returns already_exists, and mapping a previously-retired pair ") + "reactivates it instead of duplicating. Use BULK_CREATE with item_ids (comma-separated) ") + "to map many items to one target at once, reporting a per-item outcome. Use RETIRE to ") + "soft-retire one mapping by id (never a hard delete). An outside-charge mapping is ") + "stored as an institution mapping with outsideChargeMapping=true — use ") + "outside_charge_site_id (not institution_id) to create or search those. ") + "Always confirm with the user before CREATE, BULK_CREATE, or RETIRE.").add("input_schema", Json.createObjectBuilder().add("type", "object").add("properties", Json.createObjectBuilder().add("method", Json.createObjectBuilder().add("type", "string").add("description", "Operation: SEARCH, CREATE, BULK_CREATE, or RETIRE. Required.")).add("id", Json.createObjectBuilder().add("type", "string").add("description", "ItemMapping ID. Required for RETIRE.")).add("item_id", Json.createObjectBuilder().add("type", "string").add("description", "Item ID. Required for CREATE. Optional filter for SEARCH.")).add("item_ids", Json.createObjectBuilder().add("type", "string").add("description", "Comma-separated Item IDs. Required for BULK_CREATE.")).add("department_id", Json.createObjectBuilder().add("type", "string").add("description", "Department ID target. Exactly one of department_id/institution_id/outside_charge_site_id is required for CREATE/BULK_CREATE; at most one for SEARCH.")).add("institution_id", Json.createObjectBuilder().add("type", "string").add("description", "Institution ID target (plain institution mapping, not outside-charge).")).add("outside_charge_site_id", Json.createObjectBuilder().add("type", "string").add("description", "Institution ID target for an outside-charge mapping (sets outsideChargeMapping=true).")).add("query", Json.createObjectBuilder().add("type", "string").add("description", "Search text matched against the mapped item's name (case-insensitive). Used with SEARCH.")).add("limit", Json.createObjectBuilder().add("type", "string").add("description", "Max results to return (1–200). Defaults to 30. Used with SEARCH."))).add("required", Json.createArrayBuilder().add("method"))).build();
        JsonObject manageInvestigationFormatTool = Json.createObjectBuilder().add("name", "manage_investigation_format").add("description", ((("Manage the report format of an investigation: items (report fields), " + "item values (dropdown options), calculations (formulas), ") + "flags (reference ranges), and dynamic labels (conditional text). ") + "First use manage_investigations GET to find the investigation ID, ") + "then use this tool with the investigation_id.").add("input_schema", Json.createObjectBuilder().add("type", "object").add("properties", Json.createObjectBuilder().add("resource_type", Json.createObjectBuilder().add("type", "string").add("description", "Which sub-resource: ITEM, VALUE, CALCULATION, FLAG, DYNAMIC_LABEL. Required.")).add("method", Json.createObjectBuilder().add("type", "string").add("description", "ITEM supports LIST/GET/POST/PUT/DELETE. VALUE, CALCULATION, FLAG, DYNAMIC_LABEL support LIST/POST/PUT/DELETE (no GET by id). Required.")).add("investigation_id", Json.createObjectBuilder().add("type", "string").add("description", "ID of the parent investigation. Required for all operations.")).add("item_id", Json.createObjectBuilder().add("type", "string").add("description", "Investigation item ID. Required for GET/PUT/DELETE on ITEM; required for VALUE LIST/POST.")).add("id", Json.createObjectBuilder().add("type", "string").add("description", "Record ID for PUT/DELETE on VALUE, CALCULATION, FLAG, DYNAMIC_LABEL.")).add("name", Json.createObjectBuilder().add("type", "string").add("description", "Name. Required for ITEM POST and VALUE POST.")).add("code", Json.createObjectBuilder().add("type", "string").add("description", "Short code. Auto-generated from name if omitted.")).add("description", Json.createObjectBuilder().add("type", "string").add("description", "Description text for items.")).add("order_no", Json.createObjectBuilder().add("type", "string").add("description", "Display order number.")).add("ix_item_type", Json.createObjectBuilder().add("type", "string").add("description", "InvestigationItemType: Label, Value, Calculation, Flag, DynamicLabel, Css, Barcode, Html, MeasurementUnit, Image. Required for ITEM POST.")).add("ix_item_value_type", Json.createObjectBuilder().add("type", "string").add("description", "InvestigationItemValueType: Varchar, Memo, Double, Integer, Long, List. Required for Value-type items.")).add("automated", Json.createObjectBuilder().add("type", "string").add("description", "'true' if value comes from an automated analyzer.")).add("result_code", Json.createObjectBuilder().add("type", "string").add("description", "Result code for analyzer mapping.")).add("format_prefix", Json.createObjectBuilder().add("type", "string").add("description", "Prefix displayed before the value.")).add("format_suffix", Json.createObjectBuilder().add("type", "string").add("description", "Suffix displayed after the value (e.g. unit).")).add("htmltext", Json.createObjectBuilder().add("type", "string").add("description", "HTML content for Label/Html type items.")).add("can_not_approve_if_empty", Json.createObjectBuilder().add("type", "string").add("description", "'true' to block approval if value is empty.")).add("absolute_low_value", Json.createObjectBuilder().add("type", "string").add("description", "Absolute minimum acceptable value.")).add("absolute_high_value", Json.createObjectBuilder().add("type", "string").add("description", "Absolute maximum acceptable value.")).add("cal_ix_item_id", Json.createObjectBuilder().add("type", "string").add("description", "CALCULATION: ID of the calculated (target) item.")).add("val_ix_item_id", Json.createObjectBuilder().add("type", "string").add("description", "CALCULATION: ID of the source value item (when calculationType=Value).")).add("calculation_type", Json.createObjectBuilder().add("type", "string").add("description", "CalculationType: Value, Constant, Addition, Substraction, Multiplication, Devision, Power, OpeningBracket, ClosingBracket, AgeInMonths, AgeInYears, AgeInDays, GenderDependentConstant, JavaScript.")).add("constant_value", Json.createObjectBuilder().add("type", "string").add("description", "Constant value for Constant type.")).add("male_constant_value", Json.createObjectBuilder().add("type", "string").add("description", "Male constant for GenderDependentConstant.")).add("female_constant_value", Json.createObjectBuilder().add("type", "string").add("description", "Female constant for GenderDependentConstant.")).add("javascript", Json.createObjectBuilder().add("type", "string").add("description", "JavaScript expression for JavaScript calculation type.")).add("investigation_item_of_value_type_id", Json.createObjectBuilder().add("type", "string").add("description", "FLAG: ID of the value item to monitor.")).add("investigation_item_of_flag_type_id", Json.createObjectBuilder().add("type", "string").add("description", "FLAG: ID of the flag display item.")).add("investigation_item_of_label_type_id", Json.createObjectBuilder().add("type", "string").add("description", "DYNAMIC_LABEL: ID of the label item.")).add("sex", Json.createObjectBuilder().add("type", "string").add("description", "Sex filter: Male, Female, or omit for both. FLAG/DYNAMIC_LABEL.")).add("from_age", Json.createObjectBuilder().add("type", "string").add("description", "Minimum age in days. FLAG/DYNAMIC_LABEL.")).add("to_age", Json.createObjectBuilder().add("type", "string").add("description", "Maximum age in days. FLAG/DYNAMIC_LABEL.")).add("from_val", Json.createObjectBuilder().add("type", "string").add("description", "FLAG: Lower bound of value range.")).add("to_val", Json.createObjectBuilder().add("type", "string").add("description", "FLAG: Upper bound of value range.")).add("flag_message", Json.createObjectBuilder().add("type", "string").add("description", "Flag/label message text.")).add("high_message", Json.createObjectBuilder().add("type", "string").add("description", "FLAG: Message when value is above range.")).add("low_message", Json.createObjectBuilder().add("type", "string").add("description", "FLAG: Message when value is below range.")).add("normal_message", Json.createObjectBuilder().add("type", "string").add("description", "FLAG: Message when value is within range.")).add("display_flag_message", Json.createObjectBuilder().add("type", "string").add("description", "FLAG: 'true' to display the flag message.")).add("display_high_message", Json.createObjectBuilder().add("type", "string").add("description", "FLAG: 'true' to display the high message.")).add("display_low_message", Json.createObjectBuilder().add("type", "string").add("description", "FLAG: 'true' to display the low message.")).add("display_normal_message", Json.createObjectBuilder().add("type", "string").add("description", "FLAG: 'true' to display the normal message."))).add("required", Json.createArrayBuilder().add("resource_type").add("method").add("investigation_id"))).build();
        JsonObject manageInvestigationComponentsTool = Json.createObjectBuilder().add("name", "manage_investigation_components").add("description", (((("Manage InvestigationComponent groupings used to organize report items within an investigation's " + "format (e.g. grouping FBC items under a 'White Cell Differential' heading). ") + "First use manage_investigations GET to find the investigation ID, then use this tool. ") + "method: LIST | POST | PUT | DELETE. PUT and DELETE require component_id; POST and PUT require component_name. ") + "DELETE permanently removes the component and is rejected if any report item still references it. ") + "Always confirm with the user before POST, PUT, or DELETE.").add("input_schema", Json.createObjectBuilder().add("type", "object").add("properties", Json.createObjectBuilder().add("method", Json.createObjectBuilder().add("type", "string").add("enum", Json.createArrayBuilder().add("LIST").add("POST").add("PUT").add("DELETE")).add("description", "Operation to perform.")).add("investigation_id", Json.createObjectBuilder().add("type", "string").add("description", "Investigation ID. Required for all methods.")).add("component_id", Json.createObjectBuilder().add("type", "string").add("description", "Component ID. Required for PUT and DELETE.")).add("component_name", Json.createObjectBuilder().add("type", "string").add("description", "Component name/label. Required for POST and PUT."))).add("required", Json.createArrayBuilder().add("method").add("investigation_id"))).build();
        JsonObject manageInvestigationPricingTool = Json.createObjectBuilder().add("name", "manage_investigation_pricing").add("description", (((("Manage investigation pricing (ItemFee) — the fees charged when an investigation is billed. " + "First use manage_investigations GET to find the investigation ID, then use this tool. ") + "method: LIST | POST | PUT | DELETE. PUT and DELETE require fee_id. POST requires name, feeType, and fee. ") + "DELETE soft-deletes (retires) a fee. All mutations recalculate the investigation's total and are ") + "rejected against a retired investigation. Always confirm with the user before POST, PUT, or DELETE ") + "— these changes affect live billing.").add("input_schema", Json.createObjectBuilder().add("type", "object").add("properties", Json.createObjectBuilder().add("method", Json.createObjectBuilder().add("type", "string").add("enum", Json.createArrayBuilder().add("LIST").add("POST").add("PUT").add("DELETE")).add("description", "Operation to perform.")).add("investigation_id", Json.createObjectBuilder().add("type", "string").add("description", "Investigation ID. Required for all methods.")).add("fee_id", Json.createObjectBuilder().add("type", "string").add("description", "Fee ID. Required for PUT and DELETE.")).add("name", Json.createObjectBuilder().add("type", "string").add("description", "Fee name (e.g. 'Hospital Fee', 'Professional Fee'). Required for POST.")).add("feeType", Json.createObjectBuilder().add("type", "string").add("description", "ItemFeeType enum value (e.g. OwnInstitution, Referral, Professional). Required for POST.")).add("fee", Json.createObjectBuilder().add("type", "string").add("description", "Fee amount. Required for POST.")).add("ffee", Json.createObjectBuilder().add("type", "string").add("description", "Foreigner fee amount. Optional; defaults to fee if omitted.")).add("discountAllowed", Json.createObjectBuilder().add("type", "string").add("description", "'true' or 'false' — whether discounts can be applied to this fee. Optional.")).add("institutionId", Json.createObjectBuilder().add("type", "string").add("description", "Institution ID this fee applies to. Optional.")).add("departmentId", Json.createObjectBuilder().add("type", "string").add("description", "Department ID this fee applies to. Optional.")).add("specialityId", Json.createObjectBuilder().add("type", "string").add("description", "Speciality ID this fee applies to. Optional.")).add("staffId", Json.createObjectBuilder().add("type", "string").add("description", "Staff ID this fee applies to (e.g. for Professional fees). Optional."))).add("required", Json.createArrayBuilder().add("method").add("investigation_id"))).build();
        JsonObject manageInvestigationValidatorsTool = Json.createObjectBuilder().add("name", "manage_investigation_validators").add("description", ((("Manage InvestigationValidator result-range checks (min/max value validation) for an investigation. " + "First use manage_investigations GET to find the investigation ID, then use this tool. ") + "method: LIST | POST | PUT | DELETE. PUT and DELETE require validator_id; POST requires name. ") + "minimumValue and maximumValue are optional but minimumValue cannot exceed maximumValue. ") + "DELETE soft-deletes (retires) a validator. Always confirm with the user before POST, PUT, or DELETE.").add("input_schema", Json.createObjectBuilder().add("type", "object").add("properties", Json.createObjectBuilder().add("method", Json.createObjectBuilder().add("type", "string").add("enum", Json.createArrayBuilder().add("LIST").add("POST").add("PUT").add("DELETE")).add("description", "Operation to perform.")).add("investigation_id", Json.createObjectBuilder().add("type", "string").add("description", "Investigation ID. Required for all methods.")).add("validator_id", Json.createObjectBuilder().add("type", "string").add("description", "Validator ID. Required for PUT and DELETE.")).add("name", Json.createObjectBuilder().add("type", "string").add("description", "Validator name. Required for POST.")).add("maximumValue", Json.createObjectBuilder().add("type", "string").add("description", "Maximum acceptable result value. Optional.")).add("minimumValue", Json.createObjectBuilder().add("type", "string").add("description", "Minimum acceptable result value. Optional."))).add("required", Json.createArrayBuilder().add("method").add("investigation_id"))).build();
        JsonObject manageReportFormatsTool = Json.createObjectBuilder().add("name", "manage_report_formats").add("description", (((((((((((((((("Manage the COMMON report template of a lab report format — the rows that print on every " + "report of that format: the patient-details block (name, age, gender, referring doctor, ") + "reference no, reported date, specimen), the signature block, and the footer. ") + "This is the counterpart of manage_investigation_format, which only reaches the rows of one ") + "investigation and can never touch these. Use this tool when a hospital needs the whole ") + "header/footer block nudged to clear pre-printed stationery, or a label resized. ") + "resource_type: FORMAT | ITEM. ") + "FORMAT supports LIST only (lists report formats with their template row counts) — start here ") + "to find the category_id. ") + "ITEM supports LIST | GET | POST | PUT | DELETE and requires category_id; GET/PUT/DELETE also ") + "require item_id, and POST requires name. DELETE soft-retires the row. ") + "Geometry is percentage-based: ri_top and ri_left position the row on the page, ri_width and ") + "ri_height size it, ri_font_size is in points. Only the fields you send are changed, so a PUT ") + "carrying just ri_top moves the row vertically and leaves everything else alone. ") + "Moving a whole block means one PUT per row — LIST the items first and confirm the exact list ") + "with the user before changing them. ") + "Always confirm with the user before POST, PUT, or DELETE — these changes affect every printed ") + "report in the format.").add("input_schema", Json.createObjectBuilder().add("type", "object").add("properties", Json.createObjectBuilder().add("resource_type", Json.createObjectBuilder().add("type", "string").add("enum", Json.createArrayBuilder().add("FORMAT").add("ITEM")).add("description", "FORMAT to list report formats, ITEM for template rows. Required.")).add("method", Json.createObjectBuilder().add("type", "string").add("enum", Json.createArrayBuilder().add("LIST").add("GET").add("POST").add("PUT").add("DELETE")).add("description", "Operation to perform. FORMAT supports LIST only. Required.")).add("category_id", Json.createObjectBuilder().add("type", "string").add("description", "Report format (Category) ID. Required for every ITEM operation.")).add("item_id", Json.createObjectBuilder().add("type", "string").add("description", "Common report item ID. Required for ITEM GET, PUT and DELETE.")).add("name", Json.createObjectBuilder().add("type", "string").add("description", "Row name as shown on the template screen. Required for ITEM POST.")).add("code", Json.createObjectBuilder().add("type", "string").add("description", "Short code. Auto-generated from name if omitted.")).add("description", Json.createObjectBuilder().add("type", "string").add("description", "Free-text description of the row.")).add("order_no", Json.createObjectBuilder().add("type", "string").add("description", "Display order number.")).add("page_no", Json.createObjectBuilder().add("type", "string").add("description", "Page number the row prints on.")).add("report_item_type", Json.createObjectBuilder().add("type", "string").add("description", (("What the row prints, e.g. PatientName, PatientAge, PatientSex, " + "ReferringDoctor, DepartmentBillNo, Speciman, BHT, ApprovedAt, CollectedOn, ") + "AutherizedSignature, MRN, SampledID. Omit for a static label. Send an empty ") + "string to clear it.")).add("ix_item_type", Json.createObjectBuilder().add("type", "string").add("description", "How the row renders: Label (static text), Value (a report_item_type " + "value), Css, Barcode, QrCode, Html, Image. Defaults to Label.")).add("ix_item_value_type", Json.createObjectBuilder().add("type", "string").add("description", "Value shape when ix_item_type is Value: Varchar, Memo, Double, " + "Integer, Long, Image, Line, Rectangle, Circle.")).add("htmltext", Json.createObjectBuilder().add("type", "string").add("description", "HTML content for Html-type rows.")).add("format_prefix", Json.createObjectBuilder().add("type", "string").add("description", "Text printed before the value.")).add("format_suffix", Json.createObjectBuilder().add("type", "string").add("description", "Text printed after the value.")).add("ri_top", Json.createObjectBuilder().add("type", "string").add("description", "Distance from the top of the page, in percent.")).add("ri_left", Json.createObjectBuilder().add("type", "string").add("description", "Distance from the left of the page, in percent.")).add("ri_width", Json.createObjectBuilder().add("type", "string").add("description", "Row width in percent. Reads report 30 when unset.")).add("ri_height", Json.createObjectBuilder().add("type", "string").add("description", "Row height in percent. Reads report 2 when unset.")).add("ri_font_size", Json.createObjectBuilder().add("type", "string").add("description", "Font size in points. Reads report 12 when unset.")).add("ht_pix", Json.createObjectBuilder().add("type", "string").add("description", "Image height in pixels (Image-type rows).")).add("wt_pix", Json.createObjectBuilder().add("type", "string").add("description", "Image width in pixels (Image-type rows).")).add("css_text_align", Json.createObjectBuilder().add("type", "string").add("description", "Left, Right, Center, Justify or Inherit.")).add("css_vertical_align", Json.createObjectBuilder().add("type", "string").add("description", "Baseline, Sub, Super, Top, TextTop, Middle, Bottom, TextBottom or Inherit.")).add("css_font_style", Json.createObjectBuilder().add("type", "string").add("description", "Normal, Italic, Oblique or Inherit.")).add("css_font_family", Json.createObjectBuilder().add("type", "string").add("description", "Font family name.")).add("css_font_weight", Json.createObjectBuilder().add("type", "string").add("description", "Font weight, e.g. normal or bold."))).add("required", Json.createArrayBuilder().add("resource_type").add("method"))).build();
        JsonObject manageInvestigationExportTool = Json.createObjectBuilder().add("name", "manage_investigation_export").add("description", ((("Retrieve an investigation's complete definition as one nested document: metadata " + "(incl. category/sample/container/analyzer), components, report format (items, item values, ") + "calculations, flags, dynamic labels), validators, and fees. Use this to review everything ") + "configured for an investigation in a single call — e.g. to confirm a newly-built test is ") + "complete, or as a reference when building a similar investigation. Read-only.").add("input_schema", Json.createObjectBuilder().add("type", "object").add("properties", Json.createObjectBuilder().add("investigation_id", Json.createObjectBuilder().add("type", "string").add("description", "Investigation ID. Required."))).add("required", Json.createArrayBuilder().add("investigation_id"))).build();
        JsonObject manageFormsTool = Json.createObjectBuilder().add("name", "manage_forms").add("description", (((((((((((((("Design and manage dynamic clinical form templates (create/update/retire), " + "fields of all input types (text, number, date, calendar, signature, choice lists, boolean, rating, slider, spinner), ") + "per-field choice options, and AI-generated HTML layout wrappers (editHtml/viewHtml) for custom C3 hybrid layout. ") + "Also query filled form entries and their captured values for a given admission.\n\n") + "resource_type: TEMPLATE | FIELD | CHOICE | ENTRY | VALUE\n") + "method: LIST | GET | POST | PUT | DELETE\n\n") + "TEMPLATE: LIST returns all non-retired forms. GET requires id. POST requires name. PUT requires id. DELETE requires id.\n") + "FIELD: LIST requires form_id. POST requires form_id + name + componentPresentationType. PUT requires id. DELETE requires id.\n") + "  componentPresentationType values: Input_text, Input_text_Area, TextEditor, Input_Number, Spinner, Slider, Rating, Calendar,\n") + "  SelectBooleanCheckBox, SelectBooleanButton, ToggleSwitch, TriStateCheckBox, SelectOneMenu, SelectOneRadio,\n") + "  SelectOneListBox, SelectCheckBoxMenu, SelectManyButton, MultiSelectListBox, AutoComplete, Signature\n") + "  editHtml: wrap the {{INPUT}} placeholder with Bootstrap 5 HTML. {{LABEL}} is the field label.\n") + "  viewHtml: wrap {{LABEL}} and {{VALUE}} for the read-only view.\n") + "CHOICE: LIST requires field_id. POST requires field_id + label. PUT requires id. DELETE requires id.\n") + "ENTRY: LIST requires admission_id. Returns PatientFormEntry records for the admission.\n") + "VALUE: LIST requires entry_id. Returns CaptureComponent values for a filled entry.").add("input_schema", Json.createObjectBuilder().add("type", "object").add("properties", Json.createObjectBuilder().add("resource_type", Json.createObjectBuilder().add("type", "string").add("enum", Json.createArrayBuilder().add("TEMPLATE").add("FIELD").add("CHOICE").add("ENTRY").add("VALUE")).add("description", "Which sub-resource to operate on")).add("method", Json.createObjectBuilder().add("type", "string").add("enum", Json.createArrayBuilder().add("LIST").add("GET").add("POST").add("PUT").add("DELETE")).add("description", "CRUD operation")).add("id", Json.createObjectBuilder().add("type", "string").add("description", "Record ID (string) — required for GET/PUT/DELETE on templates, fields, and choices")).add("form_id", Json.createObjectBuilder().add("type", "string").add("description", "Form template ID — required when listing or adding fields")).add("field_id", Json.createObjectBuilder().add("type", "string").add("description", "Field ID — required when listing or adding choices")).add("admission_id", Json.createObjectBuilder().add("type", "string").add("description", "PatientEncounter ID — required for ENTRY LIST")).add("entry_id", Json.createObjectBuilder().add("type", "string").add("description", "PatientFormEntry ID — required for VALUE LIST")).add("name", Json.createObjectBuilder().add("type", "string").add("description", "Display name for a template, field, or choice label")).add("description", Json.createObjectBuilder().add("type", "string").add("description", "Description text (optional)")).add("formCssClass", Json.createObjectBuilder().add("type", "string").add("description", "Bootstrap CSS class for the form row wrapper (e.g. 'row row-cols-1 row-cols-md-3 g-3')")).add("componentPresentationType", Json.createObjectBuilder().add("type", "string").add("description", "Input widget type for a field (e.g. Input_text, Calendar, SelectOneMenu, Signature, etc.)")).add("componentDataType", Json.createObjectBuilder().add("type", "string").add("description", "Data type for a field (optional)")).add("orderNo", Json.createObjectBuilder().add("type", "string").add("description", "Display order number (integer as string)")).add("required", Json.createObjectBuilder().add("type", "string").add("description", "'true' or 'false' — whether the field is mandatory")).add("placeholder", Json.createObjectBuilder().add("type", "string").add("description", "Placeholder text for text input fields")).add("minValue", Json.createObjectBuilder().add("type", "string").add("description", "Minimum value for numeric/range fields")).add("maxValue", Json.createObjectBuilder().add("type", "string").add("description", "Maximum value for numeric/range fields")).add("stepSize", Json.createObjectBuilder().add("type", "string").add("description", "Step increment for Slider/Spinner fields")).add("maxRating", Json.createObjectBuilder().add("type", "string").add("description", "Maximum star count for Rating fields")).add("onLabel", Json.createObjectBuilder().add("type", "string").add("description", "Label when SelectBooleanButton is ON")).add("offLabel", Json.createObjectBuilder().add("type", "string").add("description", "Label when SelectBooleanButton is OFF")).add("editHtml", Json.createObjectBuilder().add("type", "string").add("description", "HTML wrapper for edit mode. Use {{LABEL}} for the field label, {{INPUT}} where the PrimeFaces widget will be rendered. Use Bootstrap 5 col classes.")).add("viewHtml", Json.createObjectBuilder().add("type", "string").add("description", "HTML wrapper for view mode. Use {{LABEL}} and {{VALUE}} tokens.")).add("label", Json.createObjectBuilder().add("type", "string").add("description", "Choice label shown to the user")).add("value", Json.createObjectBuilder().add("type", "string").add("description", "Choice value stored (defaults to label if omitted)"))).add("required", Json.createArrayBuilder().add("resource_type").add("method"))).build();
        JsonObject manageSubscriptionsTool = Json.createObjectBuilder().add("name", "manage_subscriptions").add("description", (((((((("Manage notification trigger subscriptions: who receives which notification, in which department. " + "A subscription links a user to a TriggerType for a department, or — when application-wide — for the whole ") + "application (matches every department; useful for hospital-wide roles such as a Guest Relations Officer).\n\n") + "method: LIST | LIST_TRIGGER_TYPES | POST | DELETE\n\n") + "LIST_TRIGGER_TYPES: returns all available TriggerType values (name, label, medium, parent). ") + "Call this first to discover valid triggerType names.\n") + "LIST: list subscriptions; optional filters triggerType, userId, departmentId, applicationWide.\n") + "POST: create a subscription. Requires userId, triggerType, and EITHER departmentId OR applicationWide=true. ") + "Returns already_exists when an identical non-retired subscription exists.\n") + "DELETE: soft-retire the subscription with the given id.").add("input_schema", Json.createObjectBuilder().add("type", "object").add("properties", Json.createObjectBuilder().add("method", Json.createObjectBuilder().add("type", "string").add("enum", Json.createArrayBuilder().add("LIST").add("LIST_TRIGGER_TYPES").add("POST").add("DELETE")).add("description", "Operation to perform")).add("id", Json.createObjectBuilder().add("type", "string").add("description", "Subscription ID — required for DELETE")).add("triggerType", Json.createObjectBuilder().add("type", "string").add("description", "TriggerType enum name (e.g. INWARD_PATIENT_DISCHARGED). Required for POST; optional filter for LIST")).add("userId", Json.createObjectBuilder().add("type", "string").add("description", "WebUser ID. Required for POST; optional filter for LIST")).add("departmentId", Json.createObjectBuilder().add("type", "string").add("description", "Department ID. For POST, provide this OR applicationWide (not both)")).add("applicationWide", Json.createObjectBuilder().add("type", "string").add("description", "'true' to make the subscription apply across every department (null department)"))).add("required", Json.createArrayBuilder().add("method"))).build();
        JsonObject manageStaffTool = Json.createObjectBuilder().add("name", "manage_staff").add("description", ((((((("CRUD for HMIS Staff records.\n\n" + "method: LIST | GET | POST | PUT | DELETE | LINK_TO_USER\n\n") + "LIST: search staff (query, departmentId, size).\n") + "GET: get a single staff record by id.\n") + "POST: create staff — required: name; optional: code, designation (string label), departmentId, institutionId. Creates linked Person automatically.\n") + "PUT: partial update (name, code, designation, departmentId, institutionId — only supplied fields change).\n") + "DELETE: soft-retire. Supply retireComments.\n") + "LINK_TO_USER: link an existing Staff to a WebUser — requires id (userId) and staffId.\n\n") + "Always confirm with the user before POST, PUT, DELETE, or LINK_TO_USER.").add("input_schema", Json.createObjectBuilder().add("type", "object").add("properties", Json.createObjectBuilder().add("method", Json.createObjectBuilder().add("type", "string").add("enum", Json.createArrayBuilder().add("LIST").add("GET").add("POST").add("PUT").add("DELETE").add("LINK_TO_USER"))).add("id", Json.createObjectBuilder().add("type", "string").add("description", "Staff ID (or User ID for LINK_TO_USER)")).add("staffId", Json.createObjectBuilder().add("type", "string").add("description", "Staff ID to link to a user (LINK_TO_USER only)")).add("query", Json.createObjectBuilder().add("type", "string").add("description", "Name or code search term")).add("departmentId", Json.createObjectBuilder().add("type", "string")).add("institutionId", Json.createObjectBuilder().add("type", "string")).add("size", Json.createObjectBuilder().add("type", "string")).add("name", Json.createObjectBuilder().add("type", "string").add("description", "Person name for the staff member")).add("code", Json.createObjectBuilder().add("type", "string")).add("designation", Json.createObjectBuilder().add("type", "string").add("description", "Free-text designation label")).add("retireComments", Json.createObjectBuilder().add("type", "string"))).add("required", Json.createArrayBuilder().add("method"))).build();
        JsonObject manageUsersTool = Json.createObjectBuilder().add("name", "manage_users").add("description", (((((((((((((("Manage HMIS users, passwords, loggable departments, and department-scoped privileges.\n\n" + "method: LIST | GET | POST | PUT | DELETE | RESET_PASSWORD | CHANGE_PASSWORD | ") + "FORCE_PASSWORD_RESET | PASSWORD_STATUS | ") + "LIST_PRIVILEGES | ASSIGN_PRIVILEGES | REVOKE_PRIVILEGE | LIST_DEPARTMENTS | ASSIGN_DEPARTMENTS | ") + "LIST_AVAILABLE_PRIVILEGES | BULK_ASSIGN_PRIVILEGES | ASSIGN_PRIVILEGE_CATEGORIES | ") + "ASSIGN_ALL_PRIVILEGES_MULTI_DEPT\n\n") + "Privilege assignment requires departmentId; category assignment uses /users/{id}/departments/{departmentId}/privileges/category. ") + "ASSIGN_ALL_PRIVILEGES_MULTI_DEPT grants every privilege across supplied departmentIds (or all user's loggable depts if omitted). ") + "POST supports optional staffId to pre-link a Staff record at creation. ") + "Use LIST_AVAILABLE_PRIVILEGES before assigning explicit privilege names. ") + "FORCE_PASSWORD_RESET flags the account for a mandatory reset on next login without setting an actual new ") + "password (requires id only). PASSWORD_STATUS reports lastPasswordResetAt/needToResetPassword for every ") + "active user, optionally filtered by from/to (yyyy-MM-dd) — read-only, no id required. ") + "Always confirm with the user before POST, PUT, DELETE, RESET_PASSWORD, CHANGE_PASSWORD, FORCE_PASSWORD_RESET, ") + "ASSIGN_PRIVILEGES, REVOKE_PRIVILEGE, ASSIGN_DEPARTMENTS, BULK_ASSIGN_PRIVILEGES, ") + "ASSIGN_PRIVILEGE_CATEGORIES, or ASSIGN_ALL_PRIVILEGES_MULTI_DEPT.").add("input_schema", Json.createObjectBuilder().add("type", "object").add("properties", Json.createObjectBuilder().add("method", Json.createObjectBuilder().add("type", "string").add("enum", Json.createArrayBuilder().add("LIST").add("GET").add("POST").add("PUT").add("DELETE").add("RESET_PASSWORD").add("CHANGE_PASSWORD").add("FORCE_PASSWORD_RESET").add("PASSWORD_STATUS").add("LIST_PRIVILEGES").add("ASSIGN_PRIVILEGES").add("REVOKE_PRIVILEGE").add("LIST_DEPARTMENTS").add("ASSIGN_DEPARTMENTS").add("LIST_AVAILABLE_PRIVILEGES").add("BULK_ASSIGN_PRIVILEGES").add("ASSIGN_PRIVILEGE_CATEGORIES").add("ASSIGN_ALL_PRIVILEGES_MULTI_DEPT"))).add("id", Json.createObjectBuilder().add("type", "string").add("description", "User ID for user-specific operations")).add("privilegeId", Json.createObjectBuilder().add("type", "string").add("description", "Privilege assignment ID for REVOKE_PRIVILEGE")).add("query", Json.createObjectBuilder().add("type", "string").add("description", "User list/search query")).add("page", Json.createObjectBuilder().add("type", "string").add("description", "LIST page number")).add("size", Json.createObjectBuilder().add("type", "string").add("description", "LIST page size")).add("name", Json.createObjectBuilder().add("type", "string")).add("code", Json.createObjectBuilder().add("type", "string")).add("email", Json.createObjectBuilder().add("type", "string")).add("telNo", Json.createObjectBuilder().add("type", "string")).add("personName", Json.createObjectBuilder().add("type", "string")).add("personMobile", Json.createObjectBuilder().add("type", "string")).add("institutionId", Json.createObjectBuilder().add("type", "string")).add("siteId", Json.createObjectBuilder().add("type", "string")).add("departmentId", Json.createObjectBuilder().add("type", "string")).add("roleId", Json.createObjectBuilder().add("type", "string")).add("activated", Json.createObjectBuilder().add("type", "string").add("description", "'true' or 'false'")).add("loginPage", Json.createObjectBuilder().add("type", "string").add("description", "LoginPage enum name")).add("password", Json.createObjectBuilder().add("type", "string").add("description", "Password for POST")).add("newPassword", Json.createObjectBuilder().add("type", "string").add("description", "New password for RESET_PASSWORD or CHANGE_PASSWORD")).add("currentPassword", Json.createObjectBuilder().add("type", "string").add("description", "Current password for own CHANGE_PASSWORD")).add("privileges", Json.createObjectBuilder().add("type", "string").add("description", "Comma-separated privilege enum names")).add("categories", Json.createObjectBuilder().add("type", "string").add("description", "Comma-separated Privileges.getCategory() names")).add("userIds", Json.createObjectBuilder().add("type", "string").add("description", "Comma-separated user IDs for BULK_ASSIGN_PRIVILEGES")).add("departmentIds", Json.createObjectBuilder().add("type", "string").add("description", "Comma-separated department IDs for ASSIGN_DEPARTMENTS or ASSIGN_ALL_PRIVILEGES_MULTI_DEPT")).add("staffId", Json.createObjectBuilder().add("type", "string").add("description", "Staff ID to link to the user on POST or via PUT /{id}/staff")).add("retireComments", Json.createObjectBuilder().add("type", "string")).add("from", Json.createObjectBuilder().add("type", "string").add("description", "PASSWORD_STATUS filter: lastPasswordResetAt on/after this date (yyyy-MM-dd)")).add("to", Json.createObjectBuilder().add("type", "string").add("description", "PASSWORD_STATUS filter: lastPasswordResetAt on/before this date (yyyy-MM-dd)"))).add("required", Json.createArrayBuilder().add("method"))).build();
        JsonObject userRoleResetTool = Json.createObjectBuilder().add("name", "user_role_reset").add("description", (((((("Reset a user's role-template aspects (privileges/icons/subscriptions/login page) to exactly match a " + "role template for the given departments: retires records the user has that the template doesn't, ") + "and adds records the template has that the user lacks. Roles are admin-time templates only — ") + "this stamps user-level records; it never changes runtime behavior directly. ") + "roleId is optional — omit it to reset to the user's own current role (the API 400s if the user ") + "has no role). Set preview=true first to see added/retired counts per aspect without writing ") + "anything, then call again with preview omitted/false to apply. Always confirm with the user ") + "before applying (preview=false).").add("input_schema", Json.createObjectBuilder().add("type", "object").add("properties", Json.createObjectBuilder().add("id", Json.createObjectBuilder().add("type", "string").add("description", "Target WebUser ID")).add("roleId", Json.createObjectBuilder().add("type", "string").add("description", "Role template ID; omit to use the user's own role")).add("departmentIds", Json.createObjectBuilder().add("type", "string").add("description", "Comma-separated department IDs to reset")).add("aspects", Json.createObjectBuilder().add("type", "string").add("description", "Comma-separated aspects: PRIVILEGES, ICONS, SUBSCRIPTIONS, LOGIN_PAGE. Default PRIVILEGES")).add("updateUserRole", Json.createObjectBuilder().add("type", "string").add("description", "'true' or 'false' — also set WebUser.role to roleId. Default true")).add("preview", Json.createObjectBuilder().add("type", "string").add("description", "'true' to preview counts without writing. Default false"))).add("required", Json.createArrayBuilder().add("id").add("departmentIds"))).build();
        JsonObject userRoleExpandTool = Json.createObjectBuilder().add("name", "user_role_expand").add("description", ((("Add role-template records (privileges/icons/subscriptions/login page) the user is missing, for the " + "given departments. Existing extra records the user already has beyond the template are left ") + "untouched. roleId is required. Set preview=true first to see how many records would be added ") + "per aspect, then call again with preview omitted/false to apply. Always confirm with the user ") + "before applying.").add("input_schema", Json.createObjectBuilder().add("type", "object").add("properties", Json.createObjectBuilder().add("id", Json.createObjectBuilder().add("type", "string").add("description", "Target WebUser ID")).add("roleId", Json.createObjectBuilder().add("type", "string").add("description", "Role template ID (required)")).add("departmentIds", Json.createObjectBuilder().add("type", "string").add("description", "Comma-separated department IDs")).add("aspects", Json.createObjectBuilder().add("type", "string").add("description", "Comma-separated aspects: PRIVILEGES, ICONS, SUBSCRIPTIONS, LOGIN_PAGE. Default PRIVILEGES")).add("preview", Json.createObjectBuilder().add("type", "string").add("description", "'true' to preview counts without writing. Default false"))).add("required", Json.createArrayBuilder().add("id").add("roleId").add("departmentIds"))).build();
        JsonObject userRoleNarrowTool = Json.createObjectBuilder().add("name", "user_role_narrow").add("description", ((("Retire the user's records (privileges/icons/subscriptions/login page) that match a role template, " + "for the given departments. Records the user has that are NOT part of the template are left ") + "untouched. roleId is required. Set preview=true first to see how many records would be retired ") + "per aspect, then call again with preview omitted/false to apply. Always confirm with the user ") + "before applying.").add("input_schema", Json.createObjectBuilder().add("type", "object").add("properties", Json.createObjectBuilder().add("id", Json.createObjectBuilder().add("type", "string").add("description", "Target WebUser ID")).add("roleId", Json.createObjectBuilder().add("type", "string").add("description", "Role template ID (required)")).add("departmentIds", Json.createObjectBuilder().add("type", "string").add("description", "Comma-separated department IDs")).add("aspects", Json.createObjectBuilder().add("type", "string").add("description", "Comma-separated aspects: PRIVILEGES, ICONS, SUBSCRIPTIONS, LOGIN_PAGE. Default PRIVILEGES")).add("preview", Json.createObjectBuilder().add("type", "string").add("description", "'true' to preview counts without writing. Default false"))).add("required", Json.createArrayBuilder().add("id").add("roleId").add("departmentIds"))).build();
        JsonObject userBulkRoleOperationsTool = Json.createObjectBuilder().add("name", "user_bulk_role_operations").add("description", (((((("Apply RESET, EXPAND, or NARROW role-template operations to many users at once. Target users are " + "either an explicit userIds list (wins if given) or a filter by filterRoleId/filterDepartmentId ") + "(users with that role and/or an active loggable department assignment). ") + "Two-step safety gate mirroring the UI confirm dialog: first call with preview=true (confirm ") + "omitted/false) to see the resolved user count and per-aspect totals (capped at the first 200 ") + "users); only after showing this to the user and getting explicit approval, repeat the identical ") + "call with confirm=true (preview omitted/false) to actually apply. Calling with neither preview ") + "nor confirm set is rejected by the API.").add("input_schema", Json.createObjectBuilder().add("type", "object").add("properties", Json.createObjectBuilder().add("action", Json.createObjectBuilder().add("type", "string").add("enum", Json.createArrayBuilder().add("RESET").add("EXPAND").add("NARROW")).add("description", "Operation to apply to every resolved user")).add("userIds", Json.createObjectBuilder().add("type", "string").add("description", "Comma-separated WebUser IDs. Wins over filterRoleId/filterDepartmentId if given")).add("filterRoleId", Json.createObjectBuilder().add("type", "string").add("description", "Only used when userIds is omitted: match users with this role")).add("filterDepartmentId", Json.createObjectBuilder().add("type", "string").add("description", "Only used when userIds is omitted: match users with an active loggable assignment to this department")).add("roleId", Json.createObjectBuilder().add("type", "string").add("description", "Target template role ID. Omit to use each user's own current role")).add("departmentIds", Json.createObjectBuilder().add("type", "string").add("description", "Comma-separated department IDs to operate on (required)")).add("aspects", Json.createObjectBuilder().add("type", "string").add("description", "Comma-separated aspects: PRIVILEGES, ICONS, SUBSCRIPTIONS, LOGIN_PAGE. Default PRIVILEGES")).add("updateUserRole", Json.createObjectBuilder().add("type", "string").add("description", "'true' or 'false' — for RESET, also set each user's WebUser.role to roleId. Default true")).add("preview", Json.createObjectBuilder().add("type", "string").add("description", "'true' for the first, read-only call")).add("confirm", Json.createObjectBuilder().add("type", "string").add("description", "'true' for the second call that actually applies the operation"))).add("required", Json.createArrayBuilder().add("action").add("departmentIds"))).build();
        JsonObject listUserRolesTool = Json.createObjectBuilder().add("name", "list_user_roles").add("description", (("List active user roles with their role-template summary: id, name, description, template login " + "page, and counts of active role-level privileges, template icons, and template subscriptions. ") + "Use this to discover valid roleId values before calling user_role_reset/expand/narrow or ") + "user_bulk_role_operations.").add("input_schema", Json.createObjectBuilder().add("type", "object").add("properties", Json.createObjectBuilder()).add("required", Json.createArrayBuilder())).build();
        JsonObject setUserLoginPageTool = Json.createObjectBuilder().add("name", "set_user_login_page").add("description", (((("Set or remove a user's default login page override for one department. This is separate from a " + "role's template login page (admin-time only) and from the legacy WebUser.loginPage fallback. ") + "Runtime resolution order: this user+department override, then WebUser.loginPage, then HOME. ") + "action SET (default) requires loginPage (a LoginPage enum name); action DELETE removes the ") + "override for that department, falling back to the legacy behavior. Always confirm with the ") + "user before calling.").add("input_schema", Json.createObjectBuilder().add("type", "object").add("properties", Json.createObjectBuilder().add("action", Json.createObjectBuilder().add("type", "string").add("enum", Json.createArrayBuilder().add("SET").add("DELETE")).add("description", "SET to upsert the override (default), DELETE to remove it")).add("id", Json.createObjectBuilder().add("type", "string").add("description", "Target WebUser ID")).add("departmentId", Json.createObjectBuilder().add("type", "string").add("description", "Department ID")).add("loginPage", Json.createObjectBuilder().add("type", "string").add("description", "LoginPage enum name — required for action SET"))).add("required", Json.createArrayBuilder().add("id").add("departmentId"))).build();
        JsonObject managePharmacyItemsTool = Json.createObjectBuilder().add("name", "manage_pharmacy_items").add("description", (("Create, search, update, get, or retire dispensable pharmacy PharmaceuticalItem records used by dispensing.\n\n" + "method: SEARCH | GET | POST | PUT | DELETE. ") + "For classification hierarchy items such as AMP/VMP, use the pharmaceutical_items API instead. ") + "Always confirm with the user before POST, PUT, or DELETE — these changes affect live dispensing and billing.").add("input_schema", Json.createObjectBuilder().add("type", "object").add("properties", Json.createObjectBuilder().add("method", Json.createObjectBuilder().add("type", "string").add("enum", Json.createArrayBuilder().add("SEARCH").add("GET").add("POST").add("PUT").add("DELETE"))).add("id", Json.createObjectBuilder().add("type", "string")).add("query", Json.createObjectBuilder().add("type", "string")).add("size", Json.createObjectBuilder().add("type", "string")).add("name", Json.createObjectBuilder().add("type", "string")).add("code", Json.createObjectBuilder().add("type", "string")).add("categoryId", Json.createObjectBuilder().add("type", "string")).add("dosageFormId", Json.createObjectBuilder().add("type", "string")).add("ampId", Json.createObjectBuilder().add("type", "string")).add("institutionId", Json.createObjectBuilder().add("type", "string")).add("departmentId", Json.createObjectBuilder().add("type", "string")).add("retailRate", Json.createObjectBuilder().add("type", "string")).add("allowFractions", Json.createObjectBuilder().add("type", "string").add("description", "'true' or 'false'")).add("discountAllowed", Json.createObjectBuilder().add("type", "string").add("description", "'true' or 'false'")).add("retireComments", Json.createObjectBuilder().add("type", "string"))).add("required", Json.createArrayBuilder().add("method"))).build();
        JsonObject manageItemSuppliersTool = Json.createObjectBuilder().add("name", "manage_item_suppliers").add("description", ((((("Search, get, link, bulk-link, or retire pharmacy item-supplier links (an AMP linked to a Dealer institution), " + "the same links as Pharmacy → Pharmaceutical Management → Institutions → Item Suppliers.\n\n") + "method: SEARCH | GET | POST | BULK | DELETE. ") + "SEARCH filters by supplierId and/or itemId with limit/offset. POST links one item (supplierId, itemId, optional orderNo). ") + "BULK links many items to one supplier (supplierId + itemIds as comma-separated IDs, max 500) and returns a per-row outcome. ") + "DELETE retires a link by id. Find supplier IDs with the institutions API and AMP IDs with the pharmaceutical_items API (type amp). ") + "Always confirm with the user before POST, BULK, or DELETE.").add("input_schema", Json.createObjectBuilder().add("type", "object").add("properties", Json.createObjectBuilder().add("method", Json.createObjectBuilder().add("type", "string").add("enum", Json.createArrayBuilder().add("SEARCH").add("GET").add("POST").add("BULK").add("DELETE"))).add("id", Json.createObjectBuilder().add("type", "string").add("description", "Link ID — required for GET and DELETE")).add("supplierId", Json.createObjectBuilder().add("type", "string").add("description", "Dealer institution ID")).add("itemId", Json.createObjectBuilder().add("type", "string").add("description", "AMP item ID")).add("itemIds", Json.createObjectBuilder().add("type", "string").add("description", "Comma-separated AMP IDs — required for BULK")).add("orderNo", Json.createObjectBuilder().add("type", "string")).add("limit", Json.createObjectBuilder().add("type", "string")).add("offset", Json.createObjectBuilder().add("type", "string")).add("retireComments", Json.createObjectBuilder().add("type", "string"))).add("required", Json.createArrayBuilder().add("method"))).build();
        JsonObject manageChannelBookingTool = Json.createObjectBuilder().add("name", "manage_channel_booking").add("description", (((("Call documented Channel / Booking API operations. Uses the HMIS API key as the Token header, not Finance. " + "Confirm doctor/session availability before save/edit/complete/cancel operations.\n\n") + "operation: SPECIALIZATIONS | HOSPITALS | DOCTORS | DOCTOR_AVAILABILITY | DOCTOR_SESSIONS | DOCTOR_SESSION | ") + "SAVE | EDIT | COMPLETE | CHANNEL_HISTORY_LIST | CHANNEL_HISTORY_BY_REF | CANCELLATION\n") + "For POST operations, provide requestBody as a JSON object string expected by the endpoint. ") + "Always confirm with the user before SAVE, EDIT, COMPLETE, or CANCELLATION.").add("input_schema", Json.createObjectBuilder().add("type", "object").add("properties", Json.createObjectBuilder().add("operation", Json.createObjectBuilder().add("type", "string").add("enum", Json.createArrayBuilder().add("SPECIALIZATIONS").add("HOSPITALS").add("DOCTORS").add("DOCTOR_AVAILABILITY").add("DOCTOR_SESSIONS").add("DOCTOR_SESSION").add("SAVE").add("EDIT").add("COMPLETE").add("CHANNEL_HISTORY_LIST").add("CHANNEL_HISTORY_BY_REF").add("CANCELLATION"))).add("requestBody", Json.createObjectBuilder().add("type", "string").add("description", "Raw JSON request body for the selected endpoint"))).add("required", Json.createArrayBuilder().add("operation"))).build();
        JsonObject manageInpatientTemplates = Json.createObjectBuilder().add("name", "manage_inpatient_templates").add("description", (((((((((((((((((("Create, read, update, and retire document templates stored in the HMIS. " + "Templates are HTML-based with placeholder tokens that are substituted at generation time. ") + "Supported types: Prescription, MedicalCertificate, FitnessCertificate, Referral, InpatientDiagnosisCard, InpatientLetter.\n\n") + "method: LIST | GET | POST | PUT | DELETE\n\n") + "LIST: returns all non-retired templates; optional filters: type, query (name search), size.\n") + "GET: returns a single template including the full contents field; requires id.\n") + "POST: creates a new template; requires name, type, contents.\n") + "PUT: updates an existing template; requires id; optional fields: name, type, contents, defaultTemplate, autoGenerate.\n") + "DELETE: soft-retires the template; requires id.\n\n") + "InpatientLetter placeholder tokens available in contents:\n") + "  Patient: {name} {age} {sex} {address} {phone} {bht} {doa} {dod}\n") + "  Clinical: {dx} {past-dx} {allergies} {routine-medicines} {rx} {drx} {ix} {procedures}\n") + "  Vitals: {bp} {pr} {rr} {sat} {height} {weight} {bmi} {pfr}\n") + "  Vital series: {temp-series} {bp-series} {pr-series} {rr-series} {sat-series}\n") + "  Credit company: {credit_company} {credit_company_address} {credit_company_contact} {policy_no} {reference_no} {credit_limit} {company_amount}\n") + "  Institution: {institution} {department} {doctor} {letter_date}\n") + "  Billing: {final_bill} (admission net total) {final_bill_no} (final bill number) {patient_name} {patient_age} {patient_sex} (aliases of name/age/sex)\n") + "If the admission has more than one credit company, the user selects which one to use on the ") + "inward_letters page before generating; the credit company placeholders resolve to the selected company.\n") + "InpatientDiagnosisCard uses the same placeholders (credit company fields resolve to empty if not applicable).").add("input_schema", Json.createObjectBuilder().add("type", "object").add("properties", Json.createObjectBuilder().add("method", Json.createObjectBuilder().add("type", "string").add("enum", Json.createArrayBuilder().add("LIST").add("GET").add("POST").add("PUT").add("DELETE")).add("description", "Operation to perform")).add("id", Json.createObjectBuilder().add("type", "string").add("description", "Template ID — required for GET, PUT, DELETE")).add("type", Json.createObjectBuilder().add("type", "string").add("enum", Json.createArrayBuilder().add("InpatientDiagnosisCard").add("InpatientLetter")).add("description", "Template type — required for POST; optional filter for LIST")).add("name", Json.createObjectBuilder().add("type", "string").add("description", "Template name — required for POST; optional for PUT")).add("contents", Json.createObjectBuilder().add("type", "string").add("description", "HTML template body with placeholder tokens — required for POST; optional for PUT")).add("defaultTemplate", Json.createObjectBuilder().add("type", "string").add("description", "'true' or 'false' — marks this as the default template for its type")).add("autoGenerate", Json.createObjectBuilder().add("type", "string").add("description", "'true' or 'false' — auto-regenerate on encounter changes")).add("query", Json.createObjectBuilder().add("type", "string").add("description", "Name search string for LIST")).add("size", Json.createObjectBuilder().add("type", "string").add("description", "Max results for LIST (default 200)"))).add("required", Json.createArrayBuilder().add("method"))).build();
        JsonObject manageTimedItemsTool = Json.createObjectBuilder().add("name", "manage_timed_items").add("description", (((((((("Manage timed item master data (room rent, oxygen, ICU time, etc.) and their tiered fee slots. " + "TimedItems are consumed by the inward timed service page to bill patients for duration-based charges. ") + "Fees are ordered by sortOrder; each fee defines a durationHours block with an optional overShootHours grace window. ") + "durationUnit says what durationHours/overShootHours are counted in (ONE_TIME, MINUTE, HOUR, DAY) and defaults to HOUR. ") + "Methods for items: LIST, GET, POST, PUT, DELETE, RESTORE, ACTIVATE, DEACTIVATE. ") + "Methods for fees: LIST_FEES, POST_FEE, PUT_FEE, DELETE_FEE, RESTORE_FEE, PUT_FEES. ") + "DELETE and DELETE_FEE only soft-retire, and RESTORE / RESTORE_FEE undo them, so a ") + "mistaken retire is recoverable — pass includeRetired=true to LIST or GET to see what ") + "was retired and get the id to restore. ") + "Always confirm with the user before creating, updating, or retiring records.").add("input_schema", Json.createObjectBuilder().add("type", "object").add("properties", Json.createObjectBuilder().add("method", Json.createObjectBuilder().add("type", "string").add("enum", Json.createArrayBuilder().add("LIST").add("GET").add("POST").add("PUT").add("DELETE").add("RESTORE").add("ACTIVATE").add("DEACTIVATE").add("LIST_FEES").add("POST_FEE").add("PUT_FEE").add("DELETE_FEE").add("RESTORE_FEE").add("PUT_FEES")).add("description", "Operation to perform.")).add("id", Json.createObjectBuilder().add("type", "string").add("description", "Timed item id. Required for GET, PUT, DELETE, RESTORE, ACTIVATE, DEACTIVATE, LIST_FEES, POST_FEE, PUT_FEE, DELETE_FEE, RESTORE_FEE, PUT_FEES.")).add("feeId", Json.createObjectBuilder().add("type", "string").add("description", "Fee id. Required for PUT_FEE, DELETE_FEE and RESTORE_FEE.")).add("name", Json.createObjectBuilder().add("type", "string").add("description", "Name of the timed item or fee. Required for POST and POST_FEE.")).add("code", Json.createObjectBuilder().add("type", "string").add("description", "Short code. Optional; auto-generated from name if omitted on POST.")).add("departmentType", Json.createObjectBuilder().add("type", "string").add("description", "Department type enum value (e.g. Inward, Theatre). Required for POST.")).add("inwardChargeType", Json.createObjectBuilder().add("type", "string").add("description", "InwardChargeType enum value (e.g. Room, Oxygen, NursingCharge). Required for POST.")).add("departmentId", Json.createObjectBuilder().add("type", "string").add("description", "Department id. Optional.")).add("institutionId", Json.createObjectBuilder().add("type", "string").add("description", "Institution id. Optional.")).add("categoryId", Json.createObjectBuilder().add("type", "string").add("description", "TimedItemCategory (Service Group) id. Optional.")).add("inactive", Json.createObjectBuilder().add("type", "string").add("description", "true or false — whether item is inactive. Optional.")).add("fee", Json.createObjectBuilder().add("type", "string").add("description", "Fee amount for this tier block. Required for POST_FEE.")).add("ffee", Json.createObjectBuilder().add("type", "string").add("description", "Foreigner fee amount. Optional; defaults to fee if omitted.")).add("durationHours", Json.createObjectBuilder().add("type", "string").add("description", "Block duration this fee tier covers, counted in durationUnit. Required for POST_FEE unless durationUnit is ONE_TIME (must be > 0).")).add("durationUnit", Json.createObjectBuilder().add("type", "string").add("description", "ONE_TIME, MINUTE, HOUR or DAY — the unit durationHours/overShootHours are counted in. Optional; defaults to HOUR. ONE_TIME charges the fee once regardless of duration.")).add("overShootHours", Json.createObjectBuilder().add("type", "string").add("description", "Grace period beyond durationHours, in the same durationUnit, before the next tier applies. Optional.")).add("durationDaysForMoCharge", Json.createObjectBuilder().add("type", "string").add("description", "Duration days for monthly charge calculation. Optional.")).add("sortOrder", Json.createObjectBuilder().add("type", "string").add("description", "Fee tier ordering (ascending). Optional.")).add("repeating", Json.createObjectBuilder().add("type", "string").add("description", "true or false — whether this fee repeats for multiple blocks. Optional.")).add("fees", Json.createObjectBuilder().add("type", "string").add("description", ((((("PUT_FEES only — the complete slot list as a JSON array string, e.g. " + "[{\"name\":\"First hour\",\"fee\":500,\"durationHours\":1,\"durationUnit\":\"HOUR\",\"sortOrder\":1},") + "{\"id\":123,\"name\":\"Thereafter\",\"fee\":300,\"durationHours\":1,\"sortOrder\":2,\"repeating\":true}]. ") + "Include an id to update an existing slot, omit it to add one. Any existing slot ") + "missing from the array is retired. Send [] to clear every slot. Prefer this over ") + "repeated POST_FEE calls when configuring a tiered service — it is validated and ") + "applied as one atomic set.")).add("query", Json.createObjectBuilder().add("type", "string").add("description", "Search text for LIST. Matched against name and code, case-insensitively. Optional.")).add("size", Json.createObjectBuilder().add("type", "string").add("description", "Max results per page for LIST (1–100). Optional; defaults to 30.")).add("offset", Json.createObjectBuilder().add("type", "string").add("description", "LIST only — rows to skip, for paging through a catalogue larger than one page. " + "The response carries a total count so you can tell whether more remain. Optional; defaults to 0.")).add("includeRetired", Json.createObjectBuilder().add("type", "string").add("description", ("true or false — include retired records in LIST, GET and LIST_FEES. " + "Optional; defaults to false. Use it to find a record that was retired by mistake ") + "so it can be restored with RESTORE / RESTORE_FEE.")).add("retireComments", Json.createObjectBuilder().add("type", "string").add("description", "Reason for retirement. Optional for DELETE/DELETE_FEE."))).add("required", Json.createArrayBuilder().add("method"))).build();
        JsonObject manageAdmissionChargesTool = Json.createObjectBuilder().add("name", "manage_admission_charges").add("description", (((((((((((((((((((((((((((("Manage AdmissionChargeItem rows — routine charges billed automatically on every matching " + "admission (issue #23594), additive alongside room and service charges. These are NOT ") + "inpatient packages. ") + "Resolution is two-step per item, applied when an admission is saved: admission type is ") + "the outer filter, payment method the inner one; a null in either column means ") + "\"applies to all\" for that dimension. ") + "Configuration trap: because admission type is a filter, not a preference, adding one ") + "admission-type-specific row for an item completely replaces the null-admissionType row ") + "set for that item and that admission type — it does not fall back to it. Configuring ") + "(Admission Charge, Day Case, Cash) and forgetting the Day Case Credit row leaves a ") + "Credit Day Case admission with NO admission charge at all. Warn the user whenever a ") + "change would leave an item's admission-type-specific rows covering only one of Cash ") + "and Credit for a given admission type — check with LIST filtered by itemId. ") + "paymentMethod is only ever Cash or Credit (or omitted, meaning \"both\") — an admission ") + "can hold no other value; any other PaymentMethod value is rejected. ") + "The item behind a row must have a department, an institution, an inwardChargeType, and ") + "at least one live fee, or the charge cannot be billed — an item with no fee produces a ") + "charge that cancels and refunds as zero. ") + "Double-charge trap: AdmissionType.admissionFee is a separate, older mechanism already ") + "added to the bill under the Admission Fee charge type, without a bill item. An ") + "admission type with a non-zero admissionFee plus an AdmissionChargeItem configured ") + "here charges the patient twice — warn the user before configuring a general admission ") + "charge against an admission type that already has a non-zero admissionFee. ") + "At most one live row may exist per (item, admissionType, paymentMethod) triple — ") + "CREATE/UPDATE reject a duplicate; retire the existing row first, or update it instead. ") + "action: LIST | GET | CREATE | UPDATE | RETIRE | RESTORE. ") + "RETIRE only soft-retires, and RESTORE undoes it, so a mistaken retire is recoverable — ") + "pass includeRetired=true to LIST or GET to see what was retired and get the id to ") + "restore. ") + "Always confirm with the user before CREATE, UPDATE, RETIRE, or RESTORE.").add("input_schema", Json.createObjectBuilder().add("type", "object").add("properties", Json.createObjectBuilder().add("action", Json.createObjectBuilder().add("type", "string").add("enum", Json.createArrayBuilder().add("LIST").add("GET").add("CREATE").add("UPDATE").add("RETIRE").add("RESTORE")).add("description", "Operation to perform.")).add("id", Json.createObjectBuilder().add("type", "string").add("description", "AdmissionChargeItem id. Required for GET, UPDATE, RETIRE, RESTORE.")).add("itemId", Json.createObjectBuilder().add("type", "string").add("description", "Item (service) id being charged. Required for CREATE. Optional filter for LIST, and optional for UPDATE to repoint the row at a different item.")).add("admissionTypeId", Json.createObjectBuilder().add("type", "string").add("description", "AdmissionType id this row applies to. Optional; omitted means \"any admission type\". Optional filter for LIST.")).add("paymentMethod", Json.createObjectBuilder().add("type", "string").add("description", "Cash or Credit. Optional; omitted means \"both\". No other PaymentMethod value is valid here — an admission is never any other payment method.")).add("price", Json.createObjectBuilder().add("type", "string").add("description", "Charge amount, must be >= 0. Required for CREATE.")).add("qty", Json.createObjectBuilder().add("type", "string").add("description", "Quantity. Optional; defaults to 1.0.")).add("orderNo", Json.createObjectBuilder().add("type", "string").add("description", "Display ordering. Optional; defaults to 0.")).add("clearAdmissionType", Json.createObjectBuilder().add("type", "string").add("description", "true or false — UPDATE only. Sets admissionType back to null (\"any\"). Ignored if admissionTypeId is also given. A plain JSON body cannot tell \"field omitted\" apart from \"field set to null\", so clearing this column is explicit.")).add("clearPaymentMethod", Json.createObjectBuilder().add("type", "string").add("description", "true or false — UPDATE only. Sets paymentMethod back to null (\"both\"). Ignored if paymentMethod is also given.")).add("includeRetired", Json.createObjectBuilder().add("type", "string").add("description", "true or false — include retired rows in LIST/GET. Optional; defaults to false. Use it to find a row retired by mistake so it can be restored with RESTORE.")).add("retireComments", Json.createObjectBuilder().add("type", "string").add("description", "Reason for retirement. Optional for RETIRE.")).add("size", Json.createObjectBuilder().add("type", "string").add("description", "LIST only — page size (1–100). Optional; defaults to 30.")).add("offset", Json.createObjectBuilder().add("type", "string").add("description", "LIST only — rows to skip, for paging through a configuration set larger than one page. The response carries a total count so you can tell whether more remain. Optional; defaults to 0."))).add("required", Json.createArrayBuilder().add("action"))).build();
        JsonObject lookupFinanceBillTool = Json.createObjectBuilder().add("name", "lookup_finance_bill").add("description", ("Look up bills from the HMIS Finance API by bill number (insId or deptId). " + "Returns all bills matching the given bill number, including both PreBill and BilledBill records. ") + "Use this when the user asks to find or retrieve a specific bill by its printed number.").add("input_schema", Json.createObjectBuilder().add("type", "object").add("properties", Json.createObjectBuilder().add("billNumber", Json.createObjectBuilder().add("type", "string").add("description", "The bill number to search for, e.g. MP/SPB/26/027264. Matched against both insId and deptId."))).add("required", Json.createArrayBuilder().add("billNumber"))).build();
        JsonObject managePharmacyDiscountsTool = Json.createObjectBuilder().add("name", "manage_pharmacy_discounts").add("description", ((((((("Create, list, update, or retire pharmacy payment-scheme discount rows (PaymentSchemeDiscount). " + "Use BULK to set the same discount % across all pharmacy item categories for a payment scheme in one call (idempotent: re-running updates, never duplicates). ") + "method: LIST | POST | BULK | PUT | DELETE.\n\n") + "LIST: returns non-retired discount rows; optional filters: paymentSchemeId, paymentSchemeName, billType, limit.\n") + "POST: create a single row; required: discountPercent + paymentMethod; optional: categoryId, paymentSchemeId, paymentSchemeName, billType.\n") + "BULK: upsert across ALL pharmacy item categories; required: discountPercent + paymentMethod + (paymentSchemeId or paymentSchemeName); optional: billType.\n") + "PUT: update a row; required: id + discountPercent.\n") + "DELETE: soft-retire a row; required: id.\n\n") + "Default billType is PharmacySale when omitted. Always confirm with the user before POST, BULK, PUT, or DELETE.").add("input_schema", Json.createObjectBuilder().add("type", "object").add("properties", Json.createObjectBuilder().add("method", Json.createObjectBuilder().add("type", "string").add("enum", Json.createArrayBuilder().add("LIST").add("POST").add("BULK").add("PUT").add("DELETE"))).add("id", Json.createObjectBuilder().add("type", "string").add("description", "Discount row id — required for PUT and DELETE")).add("paymentSchemeId", Json.createObjectBuilder().add("type", "string").add("description", "PaymentScheme id — use with POST, BULK, LIST")).add("paymentSchemeName", Json.createObjectBuilder().add("type", "string").add("description", "PaymentScheme name (partial match for LIST, exact-then-partial for BULK/POST) — alternative to paymentSchemeId")).add("categoryId", Json.createObjectBuilder().add("type", "string").add("description", "Category id — optional for POST (single row)")).add("paymentMethod", Json.createObjectBuilder().add("type", "string").add("description", "PaymentMethod enum value, e.g. Cash, Credit, MultiplePaymentMethods — required for POST and BULK; optional for LIST")).add("billType", Json.createObjectBuilder().add("type", "string").add("description", "BillType enum value, e.g. PharmacySale — defaults to PharmacySale when omitted")).add("discountPercent", Json.createObjectBuilder().add("type", "string").add("description", "Discount percentage, e.g. '5.0'")).add("limit", Json.createObjectBuilder().add("type", "string").add("description", "Max rows for LIST (default 200)"))).add("required", Json.createArrayBuilder().add("method"))).build();
        JsonObject managePaymentSchemesTool = Json.createObjectBuilder().add("name", "manage_payment_schemes").add("description", ((((((((("List or update PaymentScheme records. " + "method: LIST | UPDATE.\n\n") + "LIST: returns all non-retired payment schemes with all billing-scope flags ") + "(validForInpatientBills, validForPharmacy, validForBilledBills, validForChanneling) ") + "and eligibility flags. Optional filter: query (name substring).\n") + "UPDATE: partial update of a payment scheme; required: id. ") + "Supply only the fields to change (name, printingName, validForInpatientBills, ") + "validForPharmacy, validForBilledBills, validForChanneling, staffMemberRequired, ") + "membershipRequired, staffRequired, staffOrFamilyRequired, memberRequired, ") + "memberOrFamilyRequired, seniorCitizenRequired, pregnantMotherRequired, orderNo). ") + "Always confirm with the user before UPDATE.").add("input_schema", Json.createObjectBuilder().add("type", "object").add("properties", Json.createObjectBuilder().add("method", Json.createObjectBuilder().add("type", "string").add("enum", Json.createArrayBuilder().add("LIST").add("UPDATE"))).add("id", Json.createObjectBuilder().add("type", "string").add("description", "PaymentScheme id — required for UPDATE")).add("query", Json.createObjectBuilder().add("type", "string").add("description", "Name substring filter for LIST")).add("limit", Json.createObjectBuilder().add("type", "string").add("description", "Max rows for LIST (default 500)")).add("name", Json.createObjectBuilder().add("type", "string").add("description", "Scheme name (UPDATE)")).add("printingName", Json.createObjectBuilder().add("type", "string").add("description", "Printing name (UPDATE)")).add("validForInpatientBills", Json.createObjectBuilder().add("type", "string").add("description", "true or false (UPDATE)")).add("validForPharmacy", Json.createObjectBuilder().add("type", "string").add("description", "true or false (UPDATE)")).add("validForBilledBills", Json.createObjectBuilder().add("type", "string").add("description", "true or false (UPDATE)")).add("validForChanneling", Json.createObjectBuilder().add("type", "string").add("description", "true or false (UPDATE)")).add("staffMemberRequired", Json.createObjectBuilder().add("type", "string").add("description", "true or false (UPDATE)")).add("membershipRequired", Json.createObjectBuilder().add("type", "string").add("description", "true or false (UPDATE)")).add("staffRequired", Json.createObjectBuilder().add("type", "string").add("description", "true or false (UPDATE)")).add("staffOrFamilyRequired", Json.createObjectBuilder().add("type", "string").add("description", "true or false (UPDATE)")).add("memberRequired", Json.createObjectBuilder().add("type", "string").add("description", "true or false (UPDATE)")).add("memberOrFamilyRequired", Json.createObjectBuilder().add("type", "string").add("description", "true or false (UPDATE)")).add("seniorCitizenRequired", Json.createObjectBuilder().add("type", "string").add("description", "true or false (UPDATE)")).add("pregnantMotherRequired", Json.createObjectBuilder().add("type", "string").add("description", "true or false (UPDATE)")).add("orderNo", Json.createObjectBuilder().add("type", "string").add("description", "Integer sort order (UPDATE)"))).add("required", Json.createArrayBuilder().add("method"))).build();
        JsonObject manageInpatientPackagesTool = Json.createObjectBuilder().add("name", "manage_inpatient_packages").add("description", ((((((((((((("Create, list, fetch, update, or retire Inpatient Package master data — fixed-price " + "package headers (per AdmissionType + RoomCategory) with their component items ") + "(services, timed items, professional-fee roles, outside charges, pharmacy items). ") + "Distinct from admission charges (manage_admission_charges), which are additive ") + "routine charges rather than a bundled package price. ") + "POST creates a full package with its items in one call. PUT always overwrites header ") + "fields — including fields you omit, which reset to their default (0 / empty) since ") + "PUT has no partial-header mode, so always send the complete header; items, if ") + "provided, fully replaces the component set (items with an id update that component, ") + "items without an id create a new one, and any existing component missing from the ") + "array is soft-retired) — omit items entirely on PUT to leave existing components ") + "untouched. totalPrice and fixedRoomCharge are always server-computed from ") + "chargeTypeAmounts and each item's fixedPrice and cannot be set directly. RETIRE ") + "cannot be undone through this API — there is no restore endpoint. Always confirm ") + "with the user before POST, PUT, or RETIRE.").add("input_schema", Json.createObjectBuilder().add("type", "object").add("properties", Json.createObjectBuilder().add("method", Json.createObjectBuilder().add("type", "string").add("enum", Json.createArrayBuilder().add("LIST").add("GET").add("POST").add("PUT").add("RETIRE")).add("description", "Operation to perform.")).add("id", Json.createObjectBuilder().add("type", "string").add("description", "Package id. Required for GET, PUT and RETIRE.")).add("name", Json.createObjectBuilder().add("type", "string").add("description", "Package name. Required for POST and PUT.")).add("admissionTypeId", Json.createObjectBuilder().add("type", "string").add("description", "AdmissionType id. Required for POST and PUT; optional filter for LIST.")).add("roomCategoryId", Json.createObjectBuilder().add("type", "string").add("description", "RoomCategory id. Required for POST and PUT; optional filter for LIST.")).add("includedRoomDurationHours", Json.createObjectBuilder().add("type", "string").add("description", "Room duration included in the package price, in hours. Optional on POST (defaults to 0); on PUT, omitting it resets it to 0 since PUT fully overwrites the header.")).add("chargeTypeAmounts", Json.createObjectBuilder().add("type", "string").add("description", (("POST/PUT — the charge-type price map as a JSON object string keyed by " + "InwardChargeType name, e.g. {\"RoomCharges\":5000,\"NursingCharges\":1000}. ") + "The RoomCharges entry becomes fixedRoomCharge; all entries are summed into ") + "totalPrice along with the items' fixedPrice.")).add("items", Json.createObjectBuilder().add("type", "string").add("description", (((((("POST/PUT — the complete component item list as a JSON array string, e.g. " + "[{\"componentType\":\"SERVICE\",\"itemId\":123,\"qty\":1,\"fixedPrice\":2000},") + "{\"id\":45,\"componentType\":\"PROFESSIONAL_FEE_ROLE\",\"roleLabel\":\"Visiting Consultant\",\"qty\":1,\"fixedPrice\":3000}]. ") + "componentType is SERVICE, TIMED_ITEM, PROFESSIONAL_FEE_ROLE, OUTSIDE_CHARGE or ") + "PHARMACY_ITEM. Every type but PROFESSIONAL_FEE_ROLE requires itemId; ") + "PROFESSIONAL_FEE_ROLE requires specialityId or roleLabel. Include an id to ") + "update an existing component, omit it to add one. On PUT, omit this whole ") + "parameter to leave existing components untouched; pass [] to retire all of them.")).add("retireComments", Json.createObjectBuilder().add("type", "string").add("description", "RETIRE only — reason for retiring the package. Optional."))).add("required", Json.createArrayBuilder().add("method"))).build();
        return Json.createArrayBuilder().add(searchCodeTool).add(fetchFileTool).add(searchConfigTool).add(manageConfigOptionTool).add(admissionNumberTool).add(admissionSearchTool).add(clinicalMetadataTool).add(itemRequestTool).add(collectingCentreFeesTool).add(inwardDiscountMatrixTool).add(inwardPriceAdjustmentTool).add(priceMatrixInwardTool).add(inwardRoomsTool).add(bedBoardSvgTool).add(manageInvestigationsTool).add(manageServicesTool).add(manageItemMappingsTool).add(manageInvestigationFormatTool).add(manageReportFormatsTool).add(manageInvestigationComponentsTool).add(manageInvestigationPricingTool).add(manageInvestigationValidatorsTool).add(manageInvestigationExportTool).add(manageFormsTool).add(manageSubscriptionsTool).add(manageStaffTool).add(manageUsersTool).add(userRoleResetTool).add(userRoleExpandTool).add(userRoleNarrowTool).add(userBulkRoleOperationsTool).add(listUserRolesTool).add(setUserLoginPageTool).add(managePharmacyItemsTool).add(manageItemSuppliersTool).add(managePharmacyDiscountsTool).add(managePaymentSchemesTool).add(manageChannelBookingTool).add(manageInpatientTemplates).add(manageTimedItemsTool).add(manageAdmissionChargesTool).add(manageInpatientPackagesTool).add(lookupFinanceBillTool).build();
    }

    // TODO(body: retention_calls_stubbed_member:callAdmissionNumberApi)
    private String executeToolCall(String toolName, JsonObject toolInput, String githubToken, String githubBranch, String hmisBaseUrl, String hmisApiKey) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for executeToolCall — see lower::lir's module docs");
    }

    private String searchGithubCode(String query, String extension, String githubToken) {
        try {
            if (query == null || query.trim().isEmpty()) {
                return "Error: query is required.";
            }
            String q = URLEncoder.encode(query + " repo:hmislk/hmis", StandardCharsets.UTF_8);
            if (extension != null && !extension.isEmpty()) {
                q += "+" + URLEncoder.encode("extension:" + extension, StandardCharsets.UTF_8);
            }
            String url = GITHUB_SEARCH_API + "?q=" + q + "&per_page=10";

            HttpClient client = HttpClient.newBuilder()
                    .connectTimeout(Duration.ofSeconds(10))
                    .build();
            HttpRequest.Builder reqBuilder = HttpRequest.newBuilder()
                    .uri(URI.create(url))
                    .timeout(Duration.ofSeconds(15))
                    .header("Accept", "application/vnd.github+json")
                    .GET();
            if (githubToken != null && !githubToken.isEmpty()) {
                reqBuilder.header("Authorization", "Bearer " + githubToken);
            }

            HttpResponse<String> response = client.send(reqBuilder.build(), HttpResponse.BodyHandlers.ofString());
            if (response.statusCode() != 200) {
                return "GitHub search failed (HTTP " + response.statusCode() + "): " + response.body();
            }

            try (JsonReader reader = Json.createReader(new StringReader(response.body()))) {
                JsonObject json = reader.readObject();
                int totalCount = json.getInt("total_count", 0);
                JsonArray items = json.getJsonArray("items");

                if (items == null || items.isEmpty()) {
                    return "No results found for query: " + query;
                }

                StringBuilder sb = new StringBuilder();
                sb.append("Found ").append(totalCount).append(" result(s). Top matches:\n\n");
                for (int i = 0; i < items.size(); i++) {
                    JsonObject item = items.getJsonObject(i);
                    String path = item.getString("path", "");
                    String name = item.getString("name", "");
                    sb.append("- ").append(path).append(" (").append(name).append(")\n");
                    if (item.containsKey("text_matches")) {
                        JsonArray matches = item.getJsonArray("text_matches");
                        for (int j = 0; j < Math.min(2, matches.size()); j++) {
                            JsonObject match = matches.getJsonObject(j);
                            String fragment = match.getString("fragment", "").trim();
                            if (!fragment.isEmpty()) {
                                int end = Math.min(200, fragment.length());
                                sb.append("  Snippet: ").append(fragment, 0, end).append("\n");
                            }
                        }
                    }
                }
                return sb.toString();
            }
        } catch (InterruptedException e) {
            Thread.currentThread().interrupt();
            return "GitHub search interrupted.";
        } catch (Exception e) {
            return "GitHub search error: " + e.getMessage();
        }
    }

    private String fetchGithubFile(String path, String branch, String githubToken) {
        try {
            if (path == null || path.trim().isEmpty()) {
                return "Error: path is required.";
            }
            String url = GITHUB_RAW_BASE + branch + "/" + path;

            HttpClient client = HttpClient.newBuilder()
                    .connectTimeout(Duration.ofSeconds(10))
                    .build();
            HttpRequest.Builder reqBuilder = HttpRequest.newBuilder()
                    .uri(URI.create(url))
                    .timeout(Duration.ofSeconds(20))
                    .GET();
            if (githubToken != null && !githubToken.isEmpty()) {
                reqBuilder.header("Authorization", "Bearer " + githubToken);
            }

            HttpResponse<String> response = client.send(reqBuilder.build(), HttpResponse.BodyHandlers.ofString());
            if (response.statusCode() == 404) {
                return "File not found: " + path + " (branch: " + branch + ")";
            }
            if (response.statusCode() != 200) {
                return "Failed to fetch file (HTTP " + response.statusCode() + "): " + path;
            }

            String content = response.body();
            if (content.length() > MAX_FILE_CONTENT_CHARS) {
                content = content.substring(0, MAX_FILE_CONTENT_CHARS)
                        + "\n\n[... content truncated at " + MAX_FILE_CONTENT_CHARS + " characters ...]";
            }
            return "File: " + path + " (branch: " + branch + ")\n\n" + content;
        } catch (InterruptedException e) {
            Thread.currentThread().interrupt();
            return "File fetch interrupted.";
        } catch (Exception e) {
            return "File fetch error: " + e.getMessage();
        }
    }

    private String searchConfigOptions(String keyword) {
        if (keyword == null || keyword.trim().isEmpty()) {
            return "Error: keyword is required.";
        }
        try {
            String jpql = "SELECT o FROM ConfigOption o "
                    + "WHERE o.retired = false "
                    + "AND o.scope = :scope "
                    + "AND LOWER(o.optionKey) LIKE :kw "
                    + "ORDER BY o.optionKey";
            Map<String, Object> params = new HashMap<>();
            params.put("scope", OptionScope.APPLICATION);
            params.put("kw", "%" + keyword.toLowerCase() + "%");

            List<ConfigOption> options = configOptionFacade.findByJpql(jpql, params);

            if (options == null || options.isEmpty()) {
                return "No config options found matching: " + keyword;
            }

            final int maxRows = 20;
            final int maxValueChars = 200;
            int displayed = Math.min(options.size(), maxRows);

            StringBuilder sb = new StringBuilder();
            sb.append("Found ").append(options.size())
                    .append(" config option(s) matching \"").append(keyword).append("\"");
            if (options.size() > maxRows) {
                sb.append(" (showing first ").append(maxRows).append(")");
            }
            sb.append(":\n\n");

            for (ConfigOption opt : options.subList(0, displayed)) {
                String value = maskSensitiveValue(opt.getOptionKey(), opt.getOptionValue());
                if (value != null && value.length() > maxValueChars) {
                    value = value.substring(0, maxValueChars) + "... (truncated)";
                }
                sb.append("Key: ").append(opt.getOptionKey()).append("\n");
                sb.append("Type: ").append(opt.getValueType()).append("\n");
                sb.append("Value: ").append(value).append("\n\n");
            }
            if (options.size() > maxRows) {
                sb.append("... ").append(options.size() - maxRows).append(" more match(es) omitted. Refine your keyword for fewer results.\n");
            }
            return sb.toString();
        } catch (Exception e) {
            LOG.log(Level.WARNING, "Config option search failed", e);
            return "Config search error: " + e.getMessage();
        }
    }

    private String manageConfigOption(String method, String key, String newValue, String hmisApiKey) {
        if (key == null || key.trim().isEmpty()) {
            return "Error: key is required.";
        }
        String normalizedMethod = method == null ? "GET" : method.trim().toUpperCase();
        if (!"GET".equals(normalizedMethod) && !"PUT".equals(normalizedMethod)) {
            return "Error: Unknown method '" + method + "'. Supported: GET, PUT";
        }
        try {
            Map<String, Object> params = new HashMap<>();
            params.put("scope", OptionScope.APPLICATION);
            params.put("k", key);
            ConfigOption option = configOptionFacade.findFirstByJpql(
                    "SELECT o FROM ConfigOption o WHERE o.retired = false AND o.scope = :scope AND o.optionKey = :k",
                    params);

            if ("PUT".equals(normalizedMethod)) {
                if (newValue == null) {
                    return "Error: value is required for PUT.";
                }
                if (option == null) {
                    return "Error: config option not found: " + key;
                }
                String oldValue = option.getOptionValue();
                OptionValueType vt = option.getValueType();
                String validationError = validateTypedValue(vt, newValue);
                if (validationError != null) {
                    return validationError;
                }
                applyTypedUpdate(key, newValue, option, vt);

                String callerName = resolveCallerName(hmisApiKey);
                LOG.log(Level.INFO,
                        "CONFIG_UPDATED via AI Chat tool key=[{0}] old=[{1}] new=[{2}] by=[{3}] at=[{4}]",
                        new Object[]{key,
                            maskSensitiveValue(key, oldValue),
                            maskSensitiveValue(key, newValue),
                            callerName,
                            new java.util.Date()});
                return "Config option updated.\nKey: " + key
                        + "\nOld value: " + maskSensitiveValue(key, oldValue)
                        + "\nNew value: " + maskSensitiveValue(key, newValue)
                        + "\nUpdated by: " + callerName;
            }

            // GET
            if (option == null) {
                return "Config option not found: " + key;
            }
            String value = maskSensitiveValue(option.getOptionKey(), option.getOptionValue());
            if (value != null && value.length() > 500) {
                value = value.substring(0, 500) + "... (truncated)";
            }
            return "Key: " + option.getOptionKey() + "\nType: " + option.getValueType()
                    + "\nScope: " + option.getScope() + "\nValue: " + value;
        } catch (Exception e) {
            LOG.log(Level.WARNING, "manage_config_option failed", e);
            return "Error: " + e.getMessage();
        }
    }

    private String validateTypedValue(OptionValueType vt, String newValue) {
        if (vt == null) {
            return null;
        }
        switch (vt) {
            case BOOLEAN:
                if (!"true".equalsIgnoreCase(newValue.trim()) && !"false".equalsIgnoreCase(newValue.trim())) {
                    return "Error: Value '" + newValue + "' is not a valid boolean (must be true or false).";
                }
                break;
            case INTEGER:
                try {
                    Integer.parseInt(newValue.trim());
                } catch (NumberFormatException e) {
                    return "Error: Value '" + newValue + "' is not a valid integer.";
                }
                break;
            case LONG:
                try {
                    Long.parseLong(newValue.trim());
                } catch (NumberFormatException e) {
                    return "Error: Value '" + newValue + "' is not a valid long integer.";
                }
                break;
            case DOUBLE:
                try {
                    Double.parseDouble(newValue.trim());
                } catch (NumberFormatException e) {
                    return "Error: Value '" + newValue + "' is not a valid number.";
                }
                break;
            default:
                break;
        }
        return null;
    }

    private void applyTypedUpdate(String key, String newValue, ConfigOption option, OptionValueType vt) {
        if (vt == OptionValueType.LONG_TEXT) {
            configOptionApplicationController.setLongTextValueByKey(key, newValue);
        } else {
            if (vt == OptionValueType.BOOLEAN) {
                configOptionApplicationController.setBooleanValueByKey(key, Boolean.parseBoolean(newValue.trim()));
            } else {
                if (vt == OptionValueType.INTEGER) {
                    configOptionApplicationController.setIntegerValueByKey(key, Integer.parseInt(newValue.trim()));
                } else {
                    option.setOptionValue(newValue);
                    configOptionFacade.edit(option);
                    configOptionApplicationController.loadApplicationOptions();
                }
            }
        }
    }

    private String resolveCallerName(String hmisApiKey) {
        if (hmisApiKey == null || hmisApiKey.trim().isEmpty()) {
            return "AI Chat (user unknown)";
        }
        try {
            Map<String, Object> p = new HashMap<>();
            p.put("k", hmisApiKey);
            ApiKey ak = apiKeyFacade.findFirstByJpql(
                    "SELECT a FROM ApiKey a WHERE a.keyValue = :k AND a.retired = false", p);
            if (ak != null && ak.getWebUser() != null) {
                return ak.getWebUser().getName() + " (AI Chat)";
            }
        } catch (Exception e) {
            LOG.log(Level.FINE, "Could not resolve caller name from hmisApiKey", e);
        }
        return "AI Chat (user unknown)";
    }

    private String maskSensitiveValue(String key, String value) {
        if (((key == null) || (value == null)) || value.isEmpty()) {
            return value;
        }
        String lk = key.toLowerCase();
        if (((((lk.contains("password") || lk.contains("secret")) || lk.contains("api key")) || lk.contains("token")) || lk.contains("apikey")) || lk.contains("private")) {
            return "***masked***";
        }
        return value;
    }

    // TODO(body: retention_namespace_token)
    private String callAdmissionNumberApi(String method, String admissionTypeId, String institutionId, String lastAdmissionNumber, String expectedLastAdmissionNumber, String hmisBaseUrl, String hmisApiKey) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for callAdmissionNumberApi — see lower::lir's module docs");
    }

    private String callAdmissionSearchApi(Map<String, String> params, String hmisBaseUrl, String hmisApiKey) {
        if (hmisBaseUrl == null || hmisBaseUrl.trim().isEmpty()) {
            return "Error: HMIS base URL is not configured. Cannot call admission search API.";
        }
        if (hmisApiKey == null || hmisApiKey.trim().isEmpty()) {
            return "Error: No active HMIS API key found for the current user.";
        }
        try {
            HttpClient client = HttpClient.newBuilder()
                    .connectTimeout(Duration.ofSeconds(10))
                    .build();

            StringBuilder urlBuilder = new StringBuilder(
                    hmisBaseUrl.trim().replaceAll("/+$", "") + "/api/inward/admissions");
            boolean first = true;
            for (Map.Entry<String, String> entry : params.entrySet()) {
                if (entry.getValue() == null || entry.getValue().trim().isEmpty()) {
                    continue;
                }
                urlBuilder.append(first ? "?" : "&")
                        .append(entry.getKey())
                        .append("=")
                        .append(URLEncoder.encode(entry.getValue().trim(), StandardCharsets.UTF_8));
                first = false;
            }

            HttpRequest request = HttpRequest.newBuilder()
                    .uri(URI.create(urlBuilder.toString()))
                    .timeout(Duration.ofSeconds(15))
                    .header("Finance", hmisApiKey)
                    .GET()
                    .build();

            HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
            return "HTTP " + response.statusCode() + "\n" + response.body();

        } catch (InterruptedException e) {
            Thread.currentThread().interrupt();
            return "Admission search API call interrupted.";
        } catch (Exception e) {
            return "Admission search API error: " + e.getMessage();
        }
    }

    // TODO(body: retention_namespace_token)
    private String callClinicalMetadataApi(String method, String type, String id, String name, String code, String desc, String query, String page, String size, String hmisBaseUrl, String hmisApiKey) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for callClinicalMetadataApi — see lower::lir's module docs");
    }

    // TODO(body: retention_namespace_token)
    private String callItemRequestApi(String method, String id, String bhtNo, String targetDepartmentId, String comments, String linesJson, String reason, String status, String fromDate, String toDate, String limit, String hmisBaseUrl, String hmisApiKey) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for callItemRequestApi — see lower::lir's module docs");
    }

    // TODO(body: retention_namespace_token)
    private String callSubscriptionApi(String method, String id, String triggerType, String userId, String departmentId, String applicationWide, String hmisBaseUrl, String hmisApiKey) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for callSubscriptionApi — see lower::lir's module docs");
    }

    // TODO(body: retention_namespace_token)
    private String callCollectingCentreFeesApi(String method, String institutionId, String feeId, String ccId, String itemId, String name, String feeType, String fee, String ffee, String departmentId, String discountAllowed, String query, String limit, String retireComments, String hmisBaseUrl, String hmisApiKey) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for callCollectingCentreFeesApi — see lower::lir's module docs");
    }

    // TODO(body: retention_namespace_token)
    private String callInwardDiscountMatrixApi(String method, String scope, String id, String departmentId, String categoryId, String categoryIds, String inwardChargeTypes, String roomCategoryIds, String admissionTypeId, String paymentSchemeId, String paymentMethod, String discountPercent, String creditCompanyId, String query, String limit, String retireComments, String hmisBaseUrl, String hmisApiKey) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for callInwardDiscountMatrixApi — see lower::lir's module docs");
    }

    // TODO(body: retention_namespace_token)
    private String callInwardPriceAdjustmentApi(String method, String scope, String id, String departmentId, String categoryId, String paymentMethod, String fromPrice, String toPrice, String margin, String creditCompanyId, String query, String limit, String retireComments, String hmisBaseUrl, String hmisApiKey) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for callInwardPriceAdjustmentApi — see lower::lir's module docs");
    }

    // TODO(body: retention_namespace_token)
    private String callPriceMatrixInwardApi(String method, String id, String departmentId, String categoryId, String paymentMethod, String margin, String discountPercent, String fromPrice, String toPrice, String admissionTypeId, String creditCompanyId, String limit, String retireComments, String hmisBaseUrl, String hmisApiKey) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for callPriceMatrixInwardApi — see lower::lir's module docs");
    }

    private String lookupUrl(String base, String query, String limit) {
        StringBuilder urlBuilder = new StringBuilder(base);
        boolean first = true;
        if (query != null && !query.isEmpty()) {
            urlBuilder.append("?query=").append(URLEncoder.encode(query, StandardCharsets.UTF_8));
            first = false;
        }
        if (limit != null && !limit.isEmpty()) {
            urlBuilder.append(first ? "?" : "&").append("limit=").append(limit);
        }
        return urlBuilder.toString();
    }

    // TODO(body: retention_unresolved_qualified_name)
    private String callInwardRoomsApi(String method, String id, String name, String code, String description, String roomCategoryId, String roomId, String departmentId, String filled, String svgChildView, String roomCharge, String maintananceCharge, String linenCharge, String nursingCharge, String moCharge, String moChargeForAfterDuration, String adminstrationCharge, String medicalCareCharge, String timedItemFeeDurationHours, String timedItemFeeOverShootHours, String timedItemFeeDurationDaysForMoCharge, String timedItemFeeDurationUnit, String query, String size, String retireComments, String timedItemId, String linkId, String hmisBaseUrl, String hmisApiKey) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for callInwardRoomsApi — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_qualified_name)
    private String callBedBoardSvgApi(String method, String id, String svgParentView, String svgChildView, String hmisBaseUrl, String hmisApiKey) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for callBedBoardSvgApi — see lower::lir's module docs");
    }

    private JsonObject buildUserMessage(String userMessage, String attachmentBase64, String attachmentMimeType) {
        if (attachmentBase64 != null && !attachmentBase64.isEmpty() && attachmentMimeType != null) {
            JsonArrayBuilder contentBuilder = Json.createArrayBuilder();

            if (attachmentMimeType.startsWith("image/")) {
                JsonObject imageSource = Json.createObjectBuilder()
                        .add("type", "base64")
                        .add("media_type", attachmentMimeType)
                        .add("data", attachmentBase64)
                        .build();
                contentBuilder.add(Json.createObjectBuilder()
                        .add("type", "image")
                        .add("source", imageSource));
            } else {
                JsonObject docSource = Json.createObjectBuilder()
                        .add("type", "base64")
                        .add("media_type", attachmentMimeType)
                        .add("data", attachmentBase64)
                        .build();
                contentBuilder.add(Json.createObjectBuilder()
                        .add("type", "document")
                        .add("source", docSource));
            }

            if (userMessage != null && !userMessage.trim().isEmpty()) {
                contentBuilder.add(Json.createObjectBuilder()
                        .add("type", "text")
                        .add("text", userMessage));
            }

            return Json.createObjectBuilder()
                    .add("role", "user")
                    .add("content", contentBuilder.build())
                    .build();
        } else {
            return Json.createObjectBuilder()
                    .add("role", "user")
                    .add("content", userMessage != null ? userMessage : "")
                    .build();
        }
    }

    private String extractTextFromContent(JsonArray contentArray) {
        if (contentArray == null) {
            return "";
        }
        for (int i = 0; i < contentArray.size(); i++) {
            JsonObject block = contentArray.getJsonObject(i);
            if ("text".equals(block.getString("type", ""))) {
                return block.getString("text", "");
            }
        }
        return "";
    }

    // TODO(body: retention_namespace_token)
    private String callInvestigationApi(String method, String id, String query, String inactive, String limit, String name, String code, String printName, String reportType, String bypassSampleWorkflow, String vatable, String vatPercentage, String categoryId, String categoryName, String sampleId, String sampleName, String containerId, String containerName, String analyzerId, String analyzerName, String hmisBaseUrl, String hmisApiKey) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for callInvestigationApi — see lower::lir's module docs");
    }

    // TODO(body: retention_namespace_token)
    private String callInvestigationComponentApi(String method, String investigationId, String componentId, String componentName, String hmisBaseUrl, String hmisApiKey) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for callInvestigationComponentApi — see lower::lir's module docs");
    }

    // TODO(body: retention_namespace_token)
    private String callInvestigationPricingApi(String method, String investigationId, String feeId, String name, String feeType, String fee, String ffee, String discountAllowed, String institutionId, String departmentId, String specialityId, String staffId, String hmisBaseUrl, String hmisApiKey) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for callInvestigationPricingApi — see lower::lir's module docs");
    }

    // TODO(body: retention_namespace_token)
    private String callInvestigationValidatorApi(String method, String investigationId, String validatorId, String name, String maximumValue, String minimumValue, String hmisBaseUrl, String hmisApiKey) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for callInvestigationValidatorApi — see lower::lir's module docs");
    }

    private String callInvestigationFullApi(String investigationId, String hmisBaseUrl, String hmisApiKey) {
        try {
            String root = (hmisBaseUrl != null) ? hmisBaseUrl.trim().replaceAll("/+$", "") : "";
            if (root.isEmpty()) return "Error: HMIS base URL is not configured.";
            if (investigationId == null || investigationId.isEmpty()) return "Error: investigation_id is required.";
            String key = (hmisApiKey != null) ? hmisApiKey.trim() : "";
            HttpClient client = HttpClient.newBuilder().connectTimeout(Duration.ofSeconds(10)).build();
            HttpRequest.Builder rb = HttpRequest.newBuilder().uri(URI.create(root + "/api/investigations/" + investigationId + "/full")).GET()
                    .timeout(Duration.ofSeconds(15));
            if (!key.isEmpty()) rb.header("Finance", key);
            HttpResponse<String> resp = client.send(rb.build(), HttpResponse.BodyHandlers.ofString());
            return "HTTP " + resp.statusCode() + "\n" + resp.body();
        } catch (Exception e) { return "Investigation Export API error: " + e.getMessage(); }
    }

    // TODO(body: retention_namespace_token)
    private String callServiceApi(String method, String id, String query, String serviceType, String categoryId, String inactive, String limit, String name, String code, String printName, String fullName, String inwardChargeType, String vatable, String vatPercentage, String hmisBaseUrl, String hmisApiKey) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for callServiceApi — see lower::lir's module docs");
    }

    // TODO(body: retention_namespace_token)
    private String callItemMappingApi(String method, String id, String itemId, String itemIds, String departmentId, String institutionId, String outsideChargeSiteId, String query, String limit, String hmisBaseUrl, String hmisApiKey) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for callItemMappingApi — see lower::lir's module docs");
    }

    // TODO(body: retention_namespace_token)
    private String callInvestigationFormatApi(String resourceType, String method, String investigationId, String itemId, String id, String name, String code, String description, String orderNo, String ixItemType, String ixItemValueType, String automated, String resultCode, String formatPrefix, String formatSuffix, String htmltext, String canNotApproveIfEmpty, String absoluteLowValue, String absoluteHighValue, String calIxItemId, String valIxItemId, String calculationType, String constantValue, String maleConstantValue, String femaleConstantValue, String javascript, String valueItemId, String flagItemId, String labelItemId, String sex, String fromAge, String toAge, String fromVal, String toVal, String flagMessage, String highMessage, String lowMessage, String normalMessage, String displayFlagMessage, String displayHighMessage, String displayLowMessage, String displayNormalMessage, String hmisBaseUrl, String hmisApiKey) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for callInvestigationFormatApi — see lower::lir's module docs");
    }

    // TODO(body: retention_namespace_token)
    private String callReportFormatApi(JsonObject toolInput, String hmisBaseUrl, String hmisApiKey) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for callReportFormatApi — see lower::lir's module docs");
    }

    // TODO(body: retention_namespace_token)
    private jakarta.json.JsonObjectBuilder buildCommonReportItemBody(JsonObject toolInput) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for buildCommonReportItemBody — see lower::lir's module docs");
    }

    private String sendReportFormatRequest(String url, String method, String body, String key) throws Exception {
        HttpClient client = HttpClient.newBuilder().connectTimeout(Duration.ofSeconds(10)).build();
        HttpRequest.Builder rb = HttpRequest.newBuilder().uri(URI.create(url))
                .timeout(Duration.ofSeconds(15));
        if ("DELETE".equals(method)) {
            rb.DELETE();
        } else if (body != null) {
            rb.method(method, HttpRequest.BodyPublishers.ofString(body)).header("Content-Type", "application/json");
        } else {
            rb.GET();
        }
        if (!key.isEmpty()) rb.header("Finance", key);
        HttpResponse<String> resp = client.send(rb.build(), HttpResponse.BodyHandlers.ofString());
        return "HTTP " + resp.statusCode() + "\n" + resp.body();
    }

    private String requireNumericId(String value, String fieldName) {
        if (value == null || !value.trim().matches("\\d+")) {
            throw new IllegalArgumentException("Error: " + fieldName + " must be a numeric id.");
        }
        return value.trim();
    }

    // TODO(body: retention_unresolved_qualified_name)
    private String callFormsApi(String resourceType, String method, String id, String formId, String fieldId, String admissionId, String entryId, String name, String description, String formCssClass, String cpt, String cdt, String orderNo, String required, String placeholder, String minValue, String maxValue, String stepSize, String maxRating, String onLabel, String offLabel, String editHtml, String viewHtml, String label, String value, String hmisBaseUrl, String hmisApiKey) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for callFormsApi — see lower::lir's module docs");
    }

    // TODO(body: retention_namespace_token)
    private String callInpatientTemplateApi(String method, String id, String templateType, String name, String contents, String defaultTemplate, String autoGenerate, String query, String size, String hmisBaseUrl, String hmisApiKey) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for callInpatientTemplateApi — see lower::lir's module docs");
    }

    // TODO(body: retention_namespace_token)
    private String callStaffApi(JsonObject input, String hmisBaseUrl, String hmisApiKey) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for callStaffApi — see lower::lir's module docs");
    }

    // TODO(body: retention_namespace_token)
    private String callUsersApi(JsonObject input, String hmisBaseUrl, String hmisApiKey) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for callUsersApi — see lower::lir's module docs");
    }

    // TODO(body: retention_namespace_token)
    private String callUserRoleOperationApi(String action, JsonObject input, boolean roleRequired, String hmisBaseUrl, String hmisApiKey) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for callUserRoleOperationApi — see lower::lir's module docs");
    }

    // TODO(body: retention_namespace_token)
    private String callUserBulkRoleOperationsApi(JsonObject input, String hmisBaseUrl, String hmisApiKey) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for callUserBulkRoleOperationsApi — see lower::lir's module docs");
    }

    private String callListUserRolesApi(String hmisBaseUrl, String hmisApiKey) {
        if (hmisBaseUrl == null || hmisBaseUrl.trim().isEmpty()) {
            return "Error: HMIS base URL is not configured.";
        }
        if (hmisApiKey == null || hmisApiKey.trim().isEmpty()) {
            return "Error: HMIS API key is not configured.";
        }
        try {
            String url = hmisBaseUrl.replaceAll("/$", "") + "/api/users/roles";
            return callHmisApi(url, "GET", null, hmisApiKey);
        } catch (Exception e) {
            return "List user roles error: " + e.getMessage();
        }
    }

    private String callSetUserLoginPageApi(JsonObject input, String hmisBaseUrl, String hmisApiKey) {
        if (hmisBaseUrl == null || hmisBaseUrl.trim().isEmpty()) {
            return "Error: HMIS base URL is not configured.";
        }
        if (hmisApiKey == null || hmisApiKey.trim().isEmpty()) {
            return "Error: HMIS API key is not configured.";
        }
        try {
            String id = requireText(jsonString(input, "id"), "id");
            String departmentId = requireText(jsonString(input, "departmentId"), "departmentId");
            String action = input.containsKey("action") ? input.getString("action", "SET").toUpperCase() : "SET";
            String base = hmisBaseUrl.replaceAll("/$", "") + "/api/users/" + id + "/login-page";
            if ("DELETE".equals(action)) {
                return callHmisApi(base + "/" + departmentId, "DELETE", null, hmisApiKey);
            }
            String loginPage = requireText(jsonString(input, "loginPage"), "loginPage");
            String body = Json.createObjectBuilder()
                    .add("departmentId", Long.parseLong(departmentId))
                    .add("loginPage", loginPage)
                    .build().toString();
            return callHmisApi(base, "PUT", body, hmisApiKey);
        } catch (Exception e) {
            return "Set user login page error: " + e.getMessage();
        }
    }

    // TODO(body: retention_calls_stubbed_member:pharmacyItemBody)
    private String callPharmacyItemsApi(JsonObject input, String hmisBaseUrl, String hmisApiKey) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for callPharmacyItemsApi — see lower::lir's module docs");
    }

    // TODO(body: retention_namespace_token)
    private String callItemSuppliersApi(JsonObject input, String hmisBaseUrl, String hmisApiKey) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for callItemSuppliersApi — see lower::lir's module docs");
    }

    private String callChannelBookingApi(JsonObject input, String hmisBaseUrl, String hmisApiKey) {
        if (hmisBaseUrl == null || hmisBaseUrl.trim().isEmpty()) {
            return "Error: HMIS base URL is not configured.";
        }
        if (hmisApiKey == null || hmisApiKey.trim().isEmpty()) {
            return "Error: HMIS API key is not configured.";
        }
        String operation = input.getString("operation", "").toUpperCase();
        String path;
        switch (operation) {
            case "SPECIALIZATIONS": path = "/specializations"; break;
            case "HOSPITALS": path = "/hospitals"; break;
            case "DOCTORS": path = "/doctors"; break;
            case "DOCTOR_AVAILABILITY": path = "/doctorAvailability"; break;
            case "DOCTOR_SESSIONS": path = "/doctorSessions"; break;
            case "DOCTOR_SESSION": path = "/doctorSession"; break;
            case "SAVE": path = "/save"; break;
            case "EDIT": path = "/edit"; break;
            case "COMPLETE": path = "/complete"; break;
            case "CHANNEL_HISTORY_LIST": path = "/channelHistoryList"; break;
            case "CHANNEL_HISTORY_BY_REF": path = "/channelHistoryByRef"; break;
            case "CANCELLATION": path = "/cancellation"; break;
            default: return "Unknown operation: " + operation;
        }
        String body = jsonString(input, "requestBody");
        if (body.isEmpty()) body = "{}";
        try {
            String url = hmisBaseUrl.replaceAll("/$", "") + "/api/channel" + path;
            HttpClient client = HttpClient.newBuilder().connectTimeout(Duration.ofSeconds(10)).build();
            HttpRequest request = HttpRequest.newBuilder()
                    .uri(URI.create(url))
                    .timeout(Duration.ofSeconds(30))
                    .header("Token", hmisApiKey)
                    .header("Content-Type", "application/json")
                    .POST(HttpRequest.BodyPublishers.ofString(body))
                    .build();
            HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
            return "HTTP " + response.statusCode() + ": " + response.body();
        } catch (InterruptedException e) {
            Thread.currentThread().interrupt();
            return "Channel booking API call interrupted.";
        } catch (Exception e) {
            return "Channel booking API error: " + e.getMessage();
        }
    }

    // TODO(body: retention_namespace_token)
    private String userBody(JsonObject input, boolean create) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for userBody — see lower::lir's module docs");
    }

    // TODO(body: retention_namespace_token)
    private String callPharmacyDiscountsApi(JsonObject input, String hmisBaseUrl, String hmisApiKey) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for callPharmacyDiscountsApi — see lower::lir's module docs");
    }

    // TODO(body: retention_namespace_token)
    private String callPaymentSchemeApi(JsonObject input, String hmisBaseUrl, String hmisApiKey) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for callPaymentSchemeApi — see lower::lir's module docs");
    }

    // TODO(body: retention_namespace_token)
    private String pharmacyItemBody(JsonObject input, boolean create) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for pharmacyItemBody — see lower::lir's module docs");
    }

    private String callHmisApi(String url, String method, String body, String hmisApiKey) throws Exception {
        HttpClient client = HttpClient.newBuilder().connectTimeout(Duration.ofSeconds(10)).build();
        HttpRequest.Builder builder = HttpRequest.newBuilder()
                .uri(URI.create(url))
                .timeout(Duration.ofSeconds(20))
                .header("Finance", hmisApiKey);
        if (body != null) {
            builder.header("Content-Type", "application/json");
        }
        switch (method) {
            case "POST":
                builder.POST(HttpRequest.BodyPublishers.ofString(body != null ? body : ""));
                break;
            case "PUT":
                builder.PUT(HttpRequest.BodyPublishers.ofString(body != null ? body : ""));
                break;
            case "DELETE":
                builder.DELETE();
                break;
            default:
                builder.GET();
        }
        HttpResponse<String> response = client.send(builder.build(), HttpResponse.BodyHandlers.ofString());
        return "HTTP " + response.statusCode() + ": " + response.body();
    }

    private String jsonString(JsonObject input, String key) {
        return input.containsKey(key) && !input.isNull(key) ? input.getString(key, "").trim() : "";
    }

    private String defaultString(String value, String defaultValue) {
        return value == null || value.isEmpty() ? defaultValue : value;
    }

    private String requireText(String value, String field) {
        if (value == null || value.trim().isEmpty()) {
            throw new IllegalArgumentException(field + " is required");
        }
        return value.trim();
    }

    private String queryParam(String key, String value) {
        return URLEncoder.encode(key, StandardCharsets.UTF_8) + "="
                + URLEncoder.encode(value == null ? "" : value, StandardCharsets.UTF_8);
    }

    private long parseLongRequired(String value, String field) {
        try {
            return Long.parseLong(requireText(value, field));
        } catch (NumberFormatException e) {
            throw new IllegalArgumentException(field + " must be numeric");
        }
    }

    // TODO(body: retention_namespace_token)
    private jakarta.json.JsonArrayBuilder csvArray(String csv) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for csvArray — see lower::lir's module docs");
    }

    // TODO(body: retention_namespace_token)
    private jakarta.json.JsonArrayBuilder csvLongArray(String csv) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for csvLongArray — see lower::lir's module docs");
    }

    private void addString(jakarta.json.JsonObjectBuilder body, String key, String value) {
        if (value != null && !value.isEmpty()) body.add(key, value);
    }

    private void addLong(jakarta.json.JsonObjectBuilder body, String key, String value) {
        if (value != null && !value.isEmpty()) body.add(key, parseLongRequired(value, key));
    }

    private void addDouble(jakarta.json.JsonObjectBuilder body, String key, String value) {
        if (value != null && !value.isEmpty()) {
            try {
                body.add(key, Double.parseDouble(value));
            } catch (NumberFormatException e) {
                throw new IllegalArgumentException(key + " must be numeric");
            }
        }
    }

    private void addBoolean(jakarta.json.JsonObjectBuilder body, String key, String value) {
        if (value == null || value.isEmpty()) return;
        String normalized = value.trim().toLowerCase(java.util.Locale.ROOT);
        if ("true".equals(normalized)) { body.add(key, true); return; }
        if ("false".equals(normalized)) { body.add(key, false); return; }
        throw new IllegalArgumentException(key + " must be 'true' or 'false', got: " + value);
    }

    // TODO(body: retention_unresolved_qualified_name)
    private String callTimedItemsApi(String method, String id, String feeId, String name, String code, String departmentType, String inwardChargeType, String departmentId, String institutionId, String categoryId, String inactive, String fee, String ffee, String durationHours, String overShootHours, String durationDaysForMoCharge, String sortOrder, String repeating, String durationUnit, String feesJson, String query, String size, String offset, String includeRetired, String retireComments, String hmisBaseUrl, String hmisApiKey) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for callTimedItemsApi — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_qualified_name)
    private String callInpatientPackagesApi(String method, String id, String name, String admissionTypeId, String roomCategoryId, String includedRoomDurationHours, String chargeTypeAmountsJson, String itemsJson, String retireComments, String hmisBaseUrl, String hmisApiKey) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for callInpatientPackagesApi — see lower::lir's module docs");
    }

    // TODO(body: retention_unresolved_qualified_name)
    private com.google.gson.JsonObject buildInpatientPackageBody(String name, String admissionTypeId, String roomCategoryId, String includedRoomDurationHours, String chargeTypeAmountsJson, String itemsJson) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for buildInpatientPackageBody — see lower::lir's module docs");
    }

    private String manageAdmissionCharges(String action, String id, String itemId, String admissionTypeId, String paymentMethod, String price, String qty, String orderNo, String clearAdmissionType, String clearPaymentMethod, String includeRetired, String retireComments, String size, String offset, String hmisApiKey) {
        String normalizedAction = action == null ? "" : action.trim().toUpperCase();
        try {
            switch (normalizedAction) {
                case "LIST": {
                    Long itemIdL = itemId.isEmpty() ? null : Long.parseLong(itemId);
                    Long admissionTypeIdL = admissionTypeId.isEmpty() ? null : Long.parseLong(admissionTypeId);
                    boolean includeRetiredB = Boolean.parseBoolean(includeRetired);
                    // Clamped to the range the tool schema advertises; search() passes
                    // limit straight to setMaxResults, so an unbounded value would page
                    // the whole table into the model's context.
                    int limit = size.isEmpty() ? 30 : Math.max(1, Math.min(100, Integer.parseInt(size)));
                    int off = offset.isEmpty() ? 0 : Integer.parseInt(offset);
                    AdmissionChargeItemPageDTO pageResult = admissionChargeApiService.search(
                            itemIdL, admissionTypeIdL, paymentMethod.isEmpty() ? null : paymentMethod,
                            includeRetiredB, limit, off);
                    return formatAdmissionChargePage(pageResult);
                }
                case "GET": {
                    if (id.isEmpty()) {
                        return "Error: id is required for GET.";
                    }
                    boolean includeRetiredB = Boolean.parseBoolean(includeRetired);
                    AdmissionChargeItemDTO dto = admissionChargeApiService.findById(Long.parseLong(id), includeRetiredB);
                    return "Admission charge item:\n" + formatAdmissionChargeItem(dto);
                }
                case "CREATE": {
                    if (itemId.isEmpty()) {
                        return "Error: itemId is required for CREATE.";
                    }
                    if (price.isEmpty()) {
                        return "Error: price is required for CREATE.";
                    }
                    AdmissionChargeItemCreateRequestDTO request = new AdmissionChargeItemCreateRequestDTO();
                    request.setItemId(Long.parseLong(itemId));
                    if (!admissionTypeId.isEmpty()) {
                        request.setAdmissionTypeId(Long.parseLong(admissionTypeId));
                    }
                    if (!paymentMethod.isEmpty()) {
                        request.setPaymentMethod(paymentMethod);
                    }
                    request.setPrice(Double.parseDouble(price));
                    if (!qty.isEmpty()) {
                        request.setQty(Double.parseDouble(qty));
                    }
                    if (!orderNo.isEmpty()) {
                        request.setOrderNo(Integer.parseInt(orderNo));
                    }
                    WebUser user = resolveCallerWebUser(hmisApiKey);
                    AdmissionChargeItemDTO dto = admissionChargeApiService.create(request, user);
                    return "Admission charge item created.\n" + formatAdmissionChargeItem(dto);
                }
                case "UPDATE": {
                    if (id.isEmpty()) {
                        return "Error: id is required for UPDATE.";
                    }
                    AdmissionChargeItemUpdateRequestDTO request = new AdmissionChargeItemUpdateRequestDTO();
                    if (!itemId.isEmpty()) {
                        request.setItemId(Long.parseLong(itemId));
                    }
                    if (!admissionTypeId.isEmpty()) {
                        request.setAdmissionTypeId(Long.parseLong(admissionTypeId));
                    } else if (!clearAdmissionType.isEmpty()) {
                        request.setClearAdmissionType(Boolean.parseBoolean(clearAdmissionType));
                    }
                    if (!paymentMethod.isEmpty()) {
                        request.setPaymentMethod(paymentMethod);
                    } else if (!clearPaymentMethod.isEmpty()) {
                        request.setClearPaymentMethod(Boolean.parseBoolean(clearPaymentMethod));
                    }
                    if (!price.isEmpty()) {
                        request.setPrice(Double.parseDouble(price));
                    }
                    if (!qty.isEmpty()) {
                        request.setQty(Double.parseDouble(qty));
                    }
                    if (!orderNo.isEmpty()) {
                        request.setOrderNo(Integer.parseInt(orderNo));
                    }
                    WebUser user = resolveCallerWebUser(hmisApiKey);
                    AdmissionChargeItemDTO dto = admissionChargeApiService.update(Long.parseLong(id), request, user);
                    return "Admission charge item updated.\n" + formatAdmissionChargeItem(dto);
                }
                case "RETIRE": {
                    if (id.isEmpty()) {
                        return "Error: id is required for RETIRE.";
                    }
                    WebUser user = resolveCallerWebUser(hmisApiKey);
                    AdmissionChargeItemDTO dto = admissionChargeApiService.retire(
                            Long.parseLong(id), retireComments.isEmpty() ? null : retireComments, user);
                    return "Admission charge item retired.\n" + formatAdmissionChargeItem(dto);
                }
                case "RESTORE": {
                    if (id.isEmpty()) {
                        return "Error: id is required for RESTORE.";
                    }
                    WebUser user = resolveCallerWebUser(hmisApiKey);
                    AdmissionChargeItemDTO dto = admissionChargeApiService.restore(Long.parseLong(id), user);
                    return "Admission charge item restored.\n" + formatAdmissionChargeItem(dto);
                }
                default:
                    return "Error: Unknown action '" + action + "'. Supported: LIST, GET, CREATE, UPDATE, RETIRE, RESTORE.";
            }
        } catch (AdmissionChargeValidationException e) {
            return "Error: " + e.getMessage();
        } catch (NumberFormatException e) {
            return "Error: invalid numeric value — " + e.getMessage();
        } catch (Exception e) {
            LOG.log(Level.WARNING, "manage_admission_charges failed for action {0}: {1}",
                    new Object[]{action, e.getMessage()});
            return "Error: " + e.getMessage();
        }
    }

    private String formatAdmissionChargeItem(AdmissionChargeItemDTO dto) {
        StringBuilder sb = new StringBuilder();
        sb.append("id: ").append(dto.getId()).append("\n");
        sb.append("item: ").append(dto.getItemName()).append(" (itemId=").append(dto.getItemId()).append(")\n");
        if (dto.getItemDepartmentName() != null) {
            sb.append("department: ").append(dto.getItemDepartmentName()).append("\n");
        }
        if (dto.getInwardChargeType() != null) {
            sb.append("inwardChargeType: ").append(dto.getInwardChargeType()).append("\n");
        }
        sb.append("admissionType: ").append(dto.getAdmissionTypeId() != null
                ? dto.getAdmissionTypeName() + " (id=" + dto.getAdmissionTypeId() + ")" : "any (applies to every admission type)")
                .append("\n");
        sb.append("paymentMethod: ").append(dto.getPaymentMethod() != null
                ? dto.getPaymentMethod() : "both (applies to Cash and Credit)").append("\n");
        sb.append("price: ").append(dto.getPrice()).append("\n");
        sb.append("qty: ").append(dto.getQty()).append("\n");
        sb.append("orderNo: ").append(dto.getOrderNo()).append("\n");
        sb.append("retired: ").append(dto.isRetired());
        return sb.toString();
    }

    private String formatAdmissionChargePage(AdmissionChargeItemPageDTO page) {
        List<AdmissionChargeItemDTO> items = page.getItems();
        if (items == null || items.isEmpty()) {
            return "No admission charge items found (total=" + page.getTotal() + ").";
        }
        StringBuilder sb = new StringBuilder();
        sb.append("Found ").append(page.getTotal()).append(" admission charge item(s); showing ")
                .append(items.size()).append(" starting at offset ").append(page.getOffset()).append(":\n\n");
        for (AdmissionChargeItemDTO dto : items) {
            sb.append(formatAdmissionChargeItem(dto)).append("\n\n");
        }
        long shownThrough = (long) page.getOffset() + items.size();
        if (shownThrough < page.getTotal()) {
            sb.append("... ").append(page.getTotal() - shownThrough)
                    .append(" more row(s) remain. Pass offset=").append(shownThrough).append(" to see the next page.\n");
        }
        return sb.toString().trim();
    }

    private WebUser resolveCallerWebUser(String hmisApiKey) {
        if (hmisApiKey == null || hmisApiKey.trim().isEmpty()) {
            return null;
        }
        try {
            Map<String, Object> p = new HashMap<>();
            p.put("k", hmisApiKey);
            ApiKey ak = apiKeyFacade.findFirstByJpql(
                    "SELECT a FROM ApiKey a WHERE a.keyValue = :k AND a.retired = false", p);
            return ak != null ? ak.getWebUser() : null;
        } catch (Exception e) {
            LOG.log(Level.FINE, "Could not resolve caller WebUser from hmisApiKey", e);
            return null;
        }
    }

    public String buildSystemPrompt(String hmisApiBaseUrl, String userHmisApiKey, String githubBranch) {
        String branch = (githubBranch != null && !githubBranch.trim().isEmpty())
                ? githubBranch.trim() : "development";

        StringBuilder sb = new StringBuilder();
        sb.append("You are an AI assistant integrated into the HMIS (Hospital Management Information System). ");
        sb.append("You help system administrators and users interact with and manage the hospital system.\n\n");

        if (hmisApiBaseUrl != null && !hmisApiBaseUrl.trim().isEmpty()) {
            sb.append("## HMIS REST API\n");
            sb.append("Base URL: ").append(hmisApiBaseUrl.trim()).append("\n");
            sb.append("Capability Statement: ").append(hmisApiBaseUrl.trim()).append("/api/capabilities\n");
            sb.append("All API paths below are relative to this base URL.\n\n");
        }

        if (userHmisApiKey != null && !userHmisApiKey.trim().isEmpty()) {
            sb.append("## Authentication\n");
            sb.append("API key: ").append(userHmisApiKey.trim()).append("\n");
            sb.append("Most endpoints use the 'Finance' header. Some modules use different headers:\n");
            sb.append("- 'Finance' header: Pharmacy, Institution, Department, Finance, Users, Login History, Sites, Inward, Membership, and most other modules\n");
            sb.append("- 'FHIR' header: FHIR Patient (/fhir/Patient) — not the Finance header\n");
            sb.append("- 'Token' header: Consultant Management (/channel/consultant) and Channel/Booking (/channel/*)\n");
            sb.append("- 'Config' header: System Configuration (/config)\n");
            sb.append("- LIMS authentication is module-specific: /lims uses URL-embedded credentials, /middleware uses JSON-body credentials, /limsmw uses HTTP Basic Auth — do NOT use the Finance header for LIMS.\n");
            sb.append("Each module description notes its required authentication scheme when it differs from 'Finance'.\n\n");
        }

        sb.append("## Tools Available to You\n");
        sb.append("You have many tools to ground your answers in the actual codebase, live configuration, clinical master data, collecting-centre fees, inward discount matrix entries, investigation master records (including category/sample/container/analyzer, components, pricing, validators, and a full-definition export), investigation report formats, dynamic clinical form templates, notification subscriptions, and document templates:\n\n");
        sb.append("### search_github_code\n");
        sb.append("Searches the hmislk/hmis repository source code for files matching keywords. ");
        sb.append("Use this first when a user asks about system behaviour, page logic, or wants to understand how something works.\n\n");
        sb.append("### fetch_github_file\n");
        sb.append("Fetches the full content of a specific file from the repository (default branch: ").append(branch).append("). ");
        sb.append("Use after search_github_code to read the actual source or XHTML.\n\n");
        sb.append("### search_config_options\n");
        sb.append("Searches live application configuration options by keyword and returns the key name, type, and current value. ");
        sb.append("Use this to find config keys that control a behaviour the user is asking about. ");
        sb.append("You can then use POST /config/setBoolean, /config/setInteger, or /config/setLongText to change a value if the user asks.\n\n");
        sb.append("### manage_clinical_metadata\n");
        sb.append("Directly create, list, update, or delete EMR clinical metadata entries (symptoms, signs, diagnoses, procedures, plans, vocabularies, ")
          .append("race, religion, blood_group, civil_status, employment, relationship). ")
          .append("Use this when the user wants to add or manage clinical master data without navigating the UI. ")
          .append("Always confirm with the user before creating or deleting entries.\n\n");
        sb.append("### manage_collecting_centre_fees\n");
        sb.append("List, create, update, retire, or recalculate item fees for a collecting centre.\n\n");
        sb.append("### manage_inward_discount_matrix\n");
        sb.append("Manage Inward Discount Matrix entries for services/investigations, pharmacy, and room charges. ")
          .append("Use scope='service' or scope='pharmacy' to pick the correct category universe. ")
          .append("Optional creditCompanyId links a row to a specific credit company; rows without creditCompanyId are the generic fallback. ")
          .append("The system tries credit-company-specific rows first, then falls back to generic rows. ")
          .append("Resolve names to IDs first using the lookup methods (LOOKUP_DEPARTMENTS, LOOKUP_SERVICE_CATEGORIES, ")
          .append("LOOKUP_PHARMACEUTICAL_ITEM_CATEGORIES, LOOKUP_ADMISSION_TYPES, LOOKUP_PAYMENT_SCHEMES, ")
          .append("LIST_PAYMENT_METHODS, LOOKUP_CREDIT_COMPANIES), ")
          .append("then POST to create, PUT to update, or DELETE to retire. ")
          .append("Always confirm with the user before POST, PUT, or DELETE — these changes affect live inward billing discounts. ")
          .append("POST returns 'already_exists' with the existing id when a duplicate combination already exists. ")
          .append("To apply one discount across many categories (e.g. every pharmaceutical category for a scheme), POST once with categoryIds ")
          .append("(comma-separated) instead of categoryId; identical existing rows are skipped and listed in the response. ")
          .append("Room charge discounts use scope='room' with inwardChargeTypes (e.g. RoomCharges) and optional roomCategoryIds; ")
          .append("a row for a room's own category wins over an all-rooms row.\n\n");
        sb.append("### manage_inward_price_adjustment\n");
        sb.append("Manage Inward Price Adjustment (margin) Matrix entries for services/investigations and pharmacy. ")
          .append("Each row defines a gross-value price range (fromPrice, toPrice) and a margin percentage to apply. ")
          .append("Optional creditCompanyId links the row to a specific credit company (0 margin for a CC means no markup). ")
          .append("The system tries credit-company-specific rows first, then falls back to generic rows. ")
          .append("Use scope='service' or scope='pharmacy'. Lookup helpers: LOOKUP_DEPARTMENTS, ")
          .append("LOOKUP_CATEGORIES (/categories/search?scope=service|pharmacy), LIST_PAYMENT_METHODS, LOOKUP_CREDIT_COMPANIES. ")
          .append("Always confirm with the user before POST, PUT, or DELETE.\n\n");
        sb.append("### manage_investigations\n");
        sb.append("Search, retrieve, create, update, activate, or deactivate investigation master records ")
          .append("(lab/diagnostic tests such as CBC, PCR, blood gas, X-ray managed as investigations). ")
          .append("Use GET to search by name, code, or printName. ")
          .append("Use POST to create — returns 'already_exists' with the existing id when a duplicate name is found, ")
          .append("so always check before creating to avoid duplicates. ")
          .append("Use PUT to update name, code, printName, reportType, bypassSampleWorkflow, vatable, or vatPercentage. ")
          .append("Set vatable=true and vatPercentage (e.g. 18) to charge VAT automatically wherever this investigation is billed; ")
          .append("vatable=false or vatPercentage=0 means no VAT. ")
          .append("For POST and PUT you can also set category (categoryId or categoryName), sample type (sampleId or sampleName), ")
          .append("collection container (containerId or containerName), and analyzer/machine (analyzerId or analyzerName) — ")
          .append("passing an *Id must reference an existing row or an error is thrown, while passing a *Name finds-or-creates ")
          .append("a matching row by name. When building a new investigation conversationally, ask the user for these four ")
          .append("(category, sample, container, analyzer) before or alongside the basic name/code so the investigation is ")
          .append("fully identifiable from the start. ")
          .append("Always confirm with the user before POST or PUT — these changes affect live investigation billing.\n\n");
        sb.append("### manage_services\n");
        sb.append("Search, retrieve, create, update, activate, or deactivate service master records ")
          .append("(billable OPD or Inward services, e.g. consultations, procedures, room charges). ")
          .append("Use GET to search by name, code, or printName, optionally filtered by serviceType ('OPD'/'Inward') or categoryId. ")
          .append("Use POST to create — serviceType and name are required, inwardChargeType is required when serviceType=Inward. ")
          .append("Returns 'already_exists' with the existing id when a duplicate name is found, so always check before creating. ")
          .append("Use PUT to update name, code, printName, fullName, categoryId, inwardChargeType, vatable, or vatPercentage. ")
          .append("Set vatable=true and vatPercentage (e.g. 18) to charge VAT automatically wherever this service is billed; ")
          .append("vatable=false or vatPercentage=0 means no VAT. ")
          .append("Always confirm with the user before POST or PUT — these changes affect live service billing.\n\n");
        sb.append("### manage_investigation_format\n");
        sb.append("Manage the internal report format of an investigation: items (report fields like labels, values, ")
          .append("calculations, flags), item values (dropdown options for List-type items), calculations (formulas ")
          .append("that compute results from other fields), flags (reference range flags by age/sex that show high/low/normal), ")
          .append("and dynamic labels (conditional text that changes based on patient age/sex). ")
          .append("First look up the investigation ID using manage_investigations GET, then use this tool. ")
          .append("resource_type: ITEM, VALUE, CALCULATION, FLAG, DYNAMIC_LABEL. ")
          .append("method: LIST, GET, POST, PUT, DELETE. ")
          .append("For ITEM POST, name and ix_item_type are required. For Value-type items, also set ix_item_value_type. ")
          .append("For CALCULATION POST, cal_ix_item_id and calculation_type are required. ")
          .append("For FLAG POST, investigation_item_of_value_type_id and investigation_item_of_flag_type_id are required. ")
          .append("Always LIST items first to get the item IDs before creating calculations, flags, or dynamic labels. ")
          .append("Always confirm with the user before POST, PUT, or DELETE.\n\n");
        sb.append("### manage_report_formats\n");
        sb.append("Manage the COMMON report template of a lab report format — the rows printed on every report ")
          .append("of that format: the patient-details block (name, age, gender, referring doctor, reference no, ")
          .append("reported date, specimen), the signature block, and the footer. ")
          .append("manage_investigation_format cannot reach these rows; they belong to the format, not to any one investigation. ")
          .append("Reach for this tool whenever a hospital prints onto pre-printed stationery and the header or footer ")
          .append("block has to move to clear a pre-printed band, or a label is coming out at the wrong size. ")
          .append("resource_type: FORMAT (LIST only — start here to find the category_id) or ITEM. ")
          .append("ITEM: LIST, GET, POST, PUT, DELETE; category_id is always required, item_id for GET/PUT/DELETE, ")
          .append("name for POST. ")
          .append("Geometry is percentage-based: ri_top/ri_left position the row, ri_width/ri_height size it, ")
          .append("ri_font_size is in points. Only the fields you send change, so a PUT carrying just ri_top nudges ")
          .append("a row vertically and leaves the rest alone. ")
          .append("Moving a whole block is one PUT per row — LIST the items first, show the user exactly which rows ")
          .append("you intend to move and by how much, and get confirmation before the first PUT. ")
          .append("Always confirm before POST, PUT, or DELETE — every printed report in the format is affected.\n\n");
        sb.append("### manage_investigation_components\n");
        sb.append("Manage InvestigationComponent groupings that organize an investigation's report items under a heading ")
          .append("(e.g. grouping FBC items under 'White Cell Differential'). ")
          .append("First look up the investigation ID using manage_investigations GET, then use this tool. ")
          .append("method: LIST, POST, PUT, DELETE. POST and PUT require component_name; PUT and DELETE require component_id. ")
          .append("DELETE permanently removes the component and fails if any report item still references it — ")
          .append("reassign or remove those items first via manage_investigation_format. ")
          .append("Always confirm with the user before POST, PUT, or DELETE.\n\n");
        sb.append("### manage_investigation_pricing\n");
        sb.append("Manage investigation pricing (ItemFee) — the fees charged when an investigation is billed. ")
          .append("First look up the investigation ID using manage_investigations GET, then use this tool. ")
          .append("method: LIST, POST, PUT, DELETE. POST requires name, feeType, and fee; PUT and DELETE require fee_id. ")
          .append("Optional fields: ffee (foreigner fee, defaults to fee), discountAllowed, institutionId, departmentId, specialityId, staffId. ")
          .append("DELETE soft-deletes (retires) a fee. All mutations recalculate the investigation's total automatically. ")
          .append("Always confirm with the user before POST, PUT, or DELETE — these changes affect live billing.\n\n");
        sb.append("### manage_investigation_validators\n");
        sb.append("Manage InvestigationValidator result-range checks (minimum/maximum acceptable result values) for an investigation. ")
          .append("First look up the investigation ID using manage_investigations GET, then use this tool. ")
          .append("method: LIST, POST, PUT, DELETE. POST requires name; PUT and DELETE require validator_id. ")
          .append("maximumValue and minimumValue are optional but minimumValue cannot exceed maximumValue. ")
          .append("DELETE soft-deletes (retires) a validator. ")
          .append("Always confirm with the user before POST, PUT, or DELETE.\n\n");
        sb.append("### manage_investigation_export\n");
        sb.append("Retrieve an investigation's complete definition as one nested document: metadata (incl. category, sample, ")
          .append("container, analyzer), components, report format (items, item values, calculations, flags, dynamic labels), ")
          .append("validators, and fees. Requires investigation_id. Read-only — use this to review everything configured for ")
          .append("an investigation in one call, e.g. to confirm a newly-built investigation is complete before telling the user ")
          .append("it's ready, or as a reference when building a similar investigation.\n\n");
        sb.append("### manage_inward_rooms\n");
        sb.append("Manage inward room master data: room categories (/inward/room-categories), ")
          .append("rooms (/inward/rooms), and room facility charges — i.e. room fee configurations — (/inward/room-facility-charges). ")
          .append("Use LIST_CATEGORIES / LIST_ROOMS / LIST_CHARGES to browse. ")
          .append("POST_CATEGORY / POST_ROOM / POST_CHARGE to create new records. ")
          .append("PUT_CATEGORY / PUT_ROOM / PUT_CHARGE to update. ")
          .append("DELETE_CATEGORY / DELETE_ROOM / DELETE_CHARGE to soft-retire. ")
          .append("LIST_TIMED_ITEMS / ADD_TIMED_ITEM / REMOVE_TIMED_ITEM manage the TimedItem services attached to a ")
          .append("room facility charge so they auto-bill by duration of stay alongside its fixed fees ")
          .append("(id = room facility charge id; timedItemId required for ADD_TIMED_ITEM; linkId required for REMOVE_TIMED_ITEM). ")
          .append("A charge's billing block is set with timedItemFeeDurationHours, timedItemFeeOverShootHours and ")
          .append("timedItemFeeDurationUnit (ONE_TIME | MINUTE | HOUR | DAY, default HOUR) — the unit says what the other two ")
          .append("are counted in, so pass DAY to charge a room per day rather than per hour. ")
          .append("Always confirm with the user before POST, PUT, or DELETE — these changes affect live inward room billing.\n\n");
        sb.append("### manage_bed_board_svg\n");
        sb.append("Read and set the graphical bed-board SVG drawings used by the Inpatient Bed Board page. ")
          .append("Every bed-board entity stores two drawings on a shared viewBox=\"0 0 1000 600\" grid: ")
          .append("svgParentView (the entity's own empty floor-plan canvas, shown when you navigate into it) and ")
          .append("svgChildView (the small shape showing how this entity looks as a tile inside its parent's canvas). ")
          .append("Sites and departments have both; a room is a leaf and has only svgChildView. ")
          .append("Methods: GET_SITE / SET_SITE / GET_DEPARTMENT / SET_DEPARTMENT / GET_ROOM / SET_ROOM (id required). ")
          .append("On SET, only the fields you pass are changed; pass an empty string to clear a drawing. ")
          .append("SVG is stored verbatim and sanitised when the bed board renders it. ")
          .append("Before authoring drawings, consult the bed-board authoring guidance on the wiki page ")
          .append("'Inpatient — Bed Board' (https://github.com/hmislk/hmis/wiki/Inpatient-Bed-Board); if you cannot reach it, ask the user to paste it. ")
          .append("The guidance documents the viewBox, the site→building→floor→unit hierarchy, copy-paste SVG examples, and a ")
          .append("draw-your-own-shapes primer (rect / ellipse / text / polygon). The same SVG fields are also accepted on ")
          .append("the normal create/update bodies of /api/sites, /api/departments, and /api/inward/rooms, but this tool is the focused way to read or set just the drawings. ")
          .append("Always confirm with the user before any SET.\n\n");
        sb.append("### manage_forms\n");
        sb.append("Design and manage dynamic clinical form templates end-to-end. ")
          .append("resource_type: TEMPLATE | FIELD | CHOICE | ENTRY | VALUE. ")
          .append("method: LIST | GET | POST | PUT | DELETE. ")
          .append("Use TEMPLATE LIST to discover existing forms. ")
          .append("Use TEMPLATE POST to create a form shell (name required, optional formCssClass for Bootstrap row layout). ")
          .append("Use FIELD POST to add fields: required params are form_id, name, and componentPresentationType. ")
          .append("Supported types: Input_text, Input_text_Area, TextEditor, Input_Number, Spinner, Slider, Rating, Calendar, ")
          .append("SelectBooleanCheckBox, SelectBooleanButton, ToggleSwitch, TriStateCheckBox, SelectOneMenu, SelectOneRadio, ")
          .append("SelectOneListBox, SelectCheckBoxMenu, SelectManyButton, MultiSelectListBox, AutoComplete, Signature. ")
          .append("Use CHOICE POST (field_id + label required) to add options for SelectOneMenu, SelectOneRadio, and other choice-type fields. ")
          .append("Use ENTRY LIST (admission_id required) to see filled forms for an inpatient admission. ")
          .append("Use VALUE LIST (entry_id required) to read all captured field values for a specific form submission.\n\n")
          .append("C3 Layout Pattern: When generating editHtml for a field, use these tokens:\n")
          .append("  {{LABEL}} — the field label text\n")
          .append("  {{INPUT}} — replaced at render time with the JSF PrimeFaces input component\n")
          .append("Use Bootstrap 5 grid classes (col-12, col-md-6, col-md-4, col-md-3) for layout. Example:\n")
          .append("  <div class=\"col-12 col-md-6 mb-3\">\n")
          .append("    <label class=\"form-label fw-semibold\">{{LABEL}}</label>\n")
          .append("    {{INPUT}}\n")
          .append("  </div>\n")
          .append("When generating viewHtml, use {{LABEL}} and {{VALUE}} (the formatted stored value).\n")
          .append("Always confirm with the user before POST, PUT, or DELETE.\n\n");
        sb.append("### manage_subscriptions\n");
        sb.append("Manage notification trigger subscriptions — who receives which notification, in which department. ")
          .append("method: LIST | LIST_TRIGGER_TYPES | POST | DELETE. ")
          .append("Use LIST_TRIGGER_TYPES first to discover valid TriggerType names. ")
          .append("Use LIST to see existing subscriptions (filter by triggerType, userId, departmentId, or applicationWide). ")
          .append("Use POST to subscribe a user (userId + triggerType + EITHER departmentId OR applicationWide=true); ")
          .append("an application-wide subscription has a null department and matches every department, which suits hospital-wide roles such as a Guest Relations Officer. ")
          .append("POST returns 'already_exists' with the existing id when an identical non-retired subscription exists. ")
          .append("Use DELETE to soft-retire a subscription by id. ")
          .append("Always confirm with the user before POST or DELETE — these changes affect who receives live notifications.\n\n");
        sb.append("### manage_timed_items\n");
        sb.append("Manage timed item master data (room rent, oxygen, ICU time, etc.) and their tiered fee slots. ")
          .append("TimedItems (DTYPE=TimedItem) are consumed by the inward timed service page to bill patients for duration-based charges. ")
          .append("Use LIST to search items — filters: query (name/code, case-insensitive), departmentType (e.g. Inward or Theatre), ")
          .append("inwardChargeType, categoryId, departmentId, institutionId, inactive. Paged with size + offset; the response carries ")
          .append("a total count so you can tell whether more rows remain. ")
          .append("Use GET to fetch a single item with its fees. ")
          .append("Use POST to create a new timed item — required: name, departmentType, inwardChargeType. ")
          .append("Use PUT to update name, code, departmentType, inwardChargeType, departmentId, institutionId, categoryId, or inactive flag. ")
          .append("Use DELETE to soft-retire an item and RESTORE to undo that. Use ACTIVATE / DEACTIVATE to toggle availability without retiring. ")
          .append("Retired records are hidden by default — pass includeRetired=true to LIST, GET or LIST_FEES to find something retired by mistake and get its id. ")
          .append("For tiered fee management: LIST_FEES lists all fees ordered by sortOrder. ")
          .append("POST_FEE creates a fee tier — required: name, durationHours (> 0, not needed when durationUnit is ONE_TIME). fee, ffee, overShootHours, sortOrder, repeating, durationUnit are optional. ")
          .append("durationUnit (ONE_TIME | MINUTE | HOUR | DAY, default HOUR) sets what durationHours/overShootHours count in. ")
          .append("sortOrder is the billing slot: it must be 1 or greater and unique within the service, and is auto-assigned to the next free slot if omitted. ")
          .append("PUT_FEE updates an existing fee tier (requires feeId). DELETE_FEE soft-retires a fee tier and RESTORE_FEE undoes that. ")
          .append("PUT_FEES replaces the entire slot list in one atomic, fully-validated call — prefer it over a run of POST_FEE calls when ")
          .append("configuring a tiered service; slots you leave out of the array are retired. ")
          .append("Always confirm with the user before POST, PUT, or DELETE — changes affect live inward timed billing.\n\n");
        sb.append("### manage_admission_charges\n");
        sb.append("Manage AdmissionChargeItem rows — routine charges billed automatically on every matching admission, ")
          .append("additive alongside room and service charges. These are NOT inpatient packages. ")
          .append("Resolution is two-step per item, applied when an admission is saved: admission type is the outer filter, ")
          .append("payment method the inner one; a null in either column means \"applies to all\" for that dimension. ")
          .append("Configuration trap: because admission type is a filter, not a preference, adding one admission-type-specific ")
          .append("row for an item completely replaces the null-admissionType row set for that item and that admission type — ")
          .append("it does not fall back to it. Configuring (Admission Charge, Day Case, Cash) and forgetting the Day Case ")
          .append("Credit row leaves a Credit Day Case admission with NO admission charge at all. Warn the user whenever a ")
          .append("change (CREATE, UPDATE, or RETIRE) would leave an item's admission-type-specific rows covering only one of ")
          .append("Cash and Credit for a given admission type — check with LIST filtered by itemId before and after the change. ")
          .append("paymentMethod is only ever Cash or Credit (or omitted, meaning \"both\") — an admission can hold no other ")
          .append("value; any other PaymentMethod value is rejected. ")
          .append("The item behind a row must have a department, an institution, an inwardChargeType, and at least one live ")
          .append("fee, or the charge cannot be billed — an item with no fee produces a charge that cancels and refunds as zero. ")
          .append("Double-charge trap: AdmissionType.admissionFee is a separate, older mechanism already added to the bill ")
          .append("under the Admission Fee charge type, without a bill item. An admission type with a non-zero admissionFee ")
          .append("plus an AdmissionChargeItem configured here charges the patient twice — warn the user before configuring ")
          .append("a general admission charge against an admission type that already has a non-zero admissionFee. ")
          .append("At most one live row may exist per (item, admissionType, paymentMethod) triple — CREATE/UPDATE reject a ")
          .append("duplicate; retire the existing row first, or update it instead. ")
          .append("action: LIST | GET | CREATE | UPDATE | RETIRE | RESTORE. LIST is paged with size + offset and filters on ")
          .append("itemId, admissionTypeId, paymentMethod, includeRetired. UPDATE uses clearAdmissionType / clearPaymentMethod ")
          .append("to explicitly reset either column back to null, since a plain body cannot tell \"omitted\" apart from ")
          .append("\"set to null\" and both are meaningful. ")
          .append("RETIRE only soft-retires, and RESTORE undoes it, so a mistaken retire is recoverable — pass ")
          .append("includeRetired=true to LIST or GET to see what was retired and get the id to restore. ")
          .append("Always confirm with the user before CREATE, UPDATE, RETIRE, or RESTORE — these changes affect live inward ")
          .append("billing on every future matching admission.\n\n");
        sb.append("### manage_inpatient_templates\n");
        sb.append("Create, read, update, and retire document templates (HTML with placeholder tokens). ")
          .append("Supported types: Prescription, MedicalCertificate, FitnessCertificate, Referral, InpatientDiagnosisCard, InpatientLetter. ")
          .append("method: LIST | GET | POST | PUT | DELETE. ")
          .append("LIST: browse templates by type and name. GET /{id}: retrieve a template including its full HTML contents. ")
          .append("POST: create a new template (name, type, contents required). PUT: update name, type, contents, defaultTemplate, or autoGenerate flags. DELETE: soft-retire. ")
          .append("InpatientLetter placeholders available in contents: {credit_company} {credit_company_address} {credit_company_contact} {policy_no} {reference_no} {credit_limit} {company_amount} {final_bill_no} ")
          .append("{institution} {department} {doctor} {letter_date} {final_bill} {patient_name} {patient_age} {patient_sex} — plus all Inpatient Diagnosis Card placeholders ")
          .append("({name} {age} {sex} {bht} {doa} {dod} {dx} {past-dx} {allergies} {rx} {drx} {ix} {procedures} {routine-medicines} vitals). ")
          .append("If an admission has multiple credit companies, the user picks one on the inward_letters page before generating. ")
          .append("Always confirm with the user before POST, PUT, or DELETE — these templates appear on the inpatient dashboard Documents page.\n\n");
        sb.append("### manage_payment_schemes\n");
        sb.append("List or update PaymentScheme records (billing-scope flags: validForInpatientBills, validForPharmacy, validForBilledBills, validForChanneling). ")
          .append("Use method=LIST to retrieve all active schemes. Optionally filter by query (name substring). ")
          .append("Use method=UPDATE (with id) for a partial update — only include the fields you want to change. ")
          .append("Always confirm with the user before UPDATE — changes affect live inward and billing flows.\n\n");

        sb.append("## How to Use the Tools\n");
        sb.append("- When a user describes a problem or asks why something behaves a certain way, search the source code first.\n");
        sb.append("- Fetch specific files (Java controllers, XHTML pages) to read the logic that controls the behaviour.\n");
        sb.append("- Search config options to find whether a configuration key controls the behaviour.\n");
        sb.append("- Combine tool results to give a precise, grounded answer with the actual config key name and current value.\n");
        sb.append("- If you identify a config fix, offer to apply it via the REST API (ask the user to confirm before writing).\n\n");

        sb.append("## Available API Modules\n");
        sb.append("Each module lists its operations. For detailed parameter documentation, use fetch_github_file on the relevant developer_docs file.\n\n");

        // ── Pharmacy ──────────────────────────────────────────────────────────
        appendModule(sb, "Pharmacy - Stock Adjustments", "/pharmacy_adjustments",
                "Adjust pharmacy stock quantities, purchase rates, retail sale rates, and expiry dates.",
                githubUrl(branch, "developer_docs/api/using-apis/API_PHARMACY_STOCK_ADJUSTMENTS.md"),
                new String[][]{
                    {"POST", "/pharmacy_adjustments/stock_quantity", "Adjust quantity of a stock batch"},
                    {"POST", "/pharmacy_adjustments/retail_rate",    "Adjust retail sale rate of a stock batch"},
                    {"POST", "/pharmacy_adjustments/purchase_rate",  "Adjust purchase rate of a stock batch"},
                    {"POST", "/pharmacy_adjustments/expiry_date",    "Adjust expiry date of a stock batch"},
                    {"POST", "/pharmacy_adjustments/backfill_finance_details", "Admin-only: backfill BillFinanceDetails for pre-fix adjustment bills (dry-run by default)"}
                });

        appendModule(sb, "Pharmacy - Search", "/pharmacy_adjustments/search",
                "Search pharmacy stocks, departments, and pharmaceutical items.",
                githubUrl(branch, "developer_docs/api/using-apis/API_PHARMACY_STOCK_ADJUSTMENTS.md"),
                new String[][]{
                    {"GET", "/pharmacy_adjustments/search/stocks",      "Search stocks with filters (department, item, quantity, expiry, batch)"},
                    {"GET", "/pharmacy_adjustments/search/departments",  "Search pharmacy departments by name"},
                    {"GET", "/pharmacy_adjustments/search/items",        "Search pharmaceutical items by name or code"}
                });

        appendModule(sb, "Pharmacy - Batches", "/pharmacy_batches",
                "Create and search Active Moiety Products (AMPs) and pharmacy stock batches.",
                githubUrl(branch, "developer_docs/api/using-apis/API_PHARMACY_STOCK_ADJUSTMENTS.md"),
                new String[][]{
                    {"POST", "/pharmacy_batches/amp/search_or_create", "Search for an AMP by name or create one if not found"},
                    {"POST", "/pharmacy_batches/create",               "Create a new pharmacy stock batch"},
                    {"GET",  "/pharmacy_batches/amp/search",           "Search AMPs by name"}
                });

        appendModule(sb, "Pharmacy - F15 Report", "/pharmacy_f15_report",
                "Generate and retrieve pharmacy F15 reports.",
                githubUrl(branch, "developer_docs/api/using-apis/API_F15_REPORT.md"),
                new String[][]{
                    {"GET", "/pharmacy_f15_report", "Retrieve F15 report data with date range and department filters"}
                });

        appendModule(sb, "Cache Warmup", "/warmup",
                "Warm the server's entity cache after a deployment or restart so the first pharmacy bills open quickly.",
                null,
                new String[][]{
                    {"GET", "/warmup/stocks", "Load all stock on hand with their item batches and items into the cache. Returns stocksLoaded and timeTakenMs"}
                });

        appendModule(sb, "Pharmacy - Stock History", "/stock_history",
                "Retrieve pharmacy stock movement and history records.",
                githubUrl(branch, "developer_docs/api/using-apis/API_STOCK_HISTORY.md"),
                new String[][]{
                    {"GET", "/stock_history", "Get stock history with date range, item, and department filters. Pass includeArchived=true to also search archived rows beyond the retention window."}
                });

        appendModule(sb, "Pharmaceutical Items", "/pharmaceutical_items",
                "Manage pharmaceutical master data: VTM (active ingredients), ATM, VMP (generic products), AMP (branded products), VMPP, and AMPP. Supports full CRUD, retire/restore, and activate/deactivate.",
                githubUrl(branch, "developer_docs/api/using-apis/API_PHARMACEUTICAL_MANAGEMENT.md"),
                new String[][]{
                    {"GET",    "/pharmaceutical_items/{type}/search",              "Search items by name or code (types: vtm, atm, vmp, amp, vmpp, ampp)"},
                    {"GET",    "/pharmaceutical_items/{type}/{id}",                "Get a pharmaceutical item by ID"},
                    {"POST",   "/pharmaceutical_items/{type}",                     "Create a new pharmaceutical item"},
                    {"PUT",    "/pharmaceutical_items/{type}/{id}",                "Update an existing pharmaceutical item"},
                    {"DELETE", "/pharmaceutical_items/{type}/{id}",                "Retire a pharmaceutical item"},
                    {"POST",   "/pharmaceutical_items/{type}/{id}/restore",        "Restore a retired pharmaceutical item"},
                    {"PATCH",  "/pharmaceutical_items/{type}/{id}/activate",       "Activate a pharmaceutical item"},
                    {"PATCH",  "/pharmaceutical_items/{type}/{id}/deactivate",     "Deactivate a pharmaceutical item"}
                });

        appendModule(sb, "Pharmacy Discounts", "/pharmacy/discounts",
                "Manage PaymentSchemeDiscount rows that control per-category discount percentages applied during pharmacy billing for a given payment scheme. "
                + "Use BULK to set the same discount % across all pharmacy item categories at once (idempotent — re-running updates existing rows, never duplicates). "
                + "Default billType is PharmacySale. Always confirm with the user before POST, BULK, PUT, or DELETE.",
                githubUrl(branch, "developer_docs/api/using-apis/pharmacy-discount-api.md"),
                new String[][]{
                    {"GET",    "/pharmacy/discounts",       "List non-retired discount rows. Filters: paymentSchemeId, paymentSchemeName, billType, limit"},
                    {"POST",   "/pharmacy/discounts",       "Create a single discount row. Body: discountPercent + paymentMethod (required), categoryId, paymentSchemeId, paymentSchemeName, billType"},
                    {"POST",   "/pharmacy/discounts/bulk",  "Bulk upsert: set discountPercent for ALL pharmacy item categories under a payment scheme. Body: discountPercent, paymentMethod (required), paymentSchemeId or paymentSchemeName, optional billType"},
                    {"PUT",    "/pharmacy/discounts/{id}",  "Update a discount row (discountPercent)"},
                    {"DELETE", "/pharmacy/discounts/{id}",  "Soft-retire a discount row"}
                });

        appendModule(sb, "Payment Schemes", "/payment-scheme",
                "List and update PaymentScheme records. "
                + "Use LIST to retrieve all active payment schemes with their billing-scope flags "
                + "(validForInpatientBills, validForPharmacy, validForBilledBills, validForChanneling) "
                + "and eligibility flags (staffMemberRequired, membershipRequired, etc.). "
                + "Use UPDATE (method=UPDATE, id required) for a partial update — only fields supplied in the body are changed. "
                + "Always confirm with the user before UPDATE — changes affect live inward and billing flows.",
                null,
                new String[][]{
                    {"GET", "/payment-scheme",      "List all active payment schemes. Optional: query (name filter), limit"},
                    {"PUT", "/payment-scheme/{id}", "Partial update: supply only fields to change (e.g. validForInpatientBills, name)"}
                });

        appendModule(sb, "Pharmacy Items", "/pharmacy/items",
                "Manage dispensable pharmacy PharmaceuticalItem records used by billing and dispensing. This is separate from the pharmaceutical hierarchy API.",
                null,
                new String[][]{
                    {"GET",    "/pharmacy/items/search", "Search dispensable pharmacy items. Filters: query, institutionId, departmentId, size"},
                    {"GET",    "/pharmacy/items/{id}",   "Get one dispensable pharmacy item"},
                    {"POST",   "/pharmacy/items",        "Create a dispensable pharmacy item. Body: name, code, categoryId, dosageFormId, ampId, institutionId, departmentId, retailRate, allowFractions, discountAllowed"},
                    {"PUT",    "/pharmacy/items/{id}",   "Update a dispensable pharmacy item"},
                    {"DELETE", "/pharmacy/items/{id}",   "Retire a dispensable pharmacy item"}
                });

        appendModule(sb, "Pharmacy Item Suppliers", "/pharmacy/item_suppliers",
                "Manage links between AMP items and Dealer suppliers (ItemsDistributors), as on Pharmacy → Pharmaceutical Management → Institutions → Item Suppliers. "
                + "Use the manage_item_suppliers tool. Always confirm with the user before linking or retiring.",
                githubUrl(branch, "developer_docs/api/using-apis/API_PHARMACY_ITEM_SUPPLIERS.md"),
                new String[][]{
                    {"GET",    "/pharmacy/item_suppliers",      "List active links. Filters: supplierId, itemId, limit, offset"},
                    {"GET",    "/pharmacy/item_suppliers/{id}", "Get one link"},
                    {"POST",   "/pharmacy/item_suppliers",      "Link one item to a Dealer. Body: supplierId, itemId, orderNo. 409 if an active link exists"},
                    {"POST",   "/pharmacy/item_suppliers/bulk", "Bulk link (max 500). Body: {supplierId, itemIds:[...]} or [{supplierId, itemId}, ...]; per-row outcomes"},
                    {"DELETE", "/pharmacy/item_suppliers/{id}", "Retire a link. Optional retireComments"}
                });

        appendModule(sb, "Pharmaceutical Config", "/pharmaceutical_config",
                "Manage pharmaceutical configuration entities: categories, dosage forms, and measurement units.",
                githubUrl(branch, "developer_docs/api/using-apis/API_PHARMACEUTICAL_MANAGEMENT.md"),
                new String[][]{
                    {"GET",    "/pharmaceutical_config/{type}/search",  "Search config entries by name or code (types: categories, dosage_forms, units)"},
                    {"GET",    "/pharmaceutical_config/{type}/{id}",    "Get config entry by ID"},
                    {"POST",   "/pharmaceutical_config/{type}",         "Create a new config entry"},
                    {"PUT",    "/pharmaceutical_config/{type}/{id}",    "Update a config entry"},
                    {"DELETE", "/pharmaceutical_config/{type}/{id}",    "Retire a config entry"}
                });

        appendModule(sb, "Pharmacy - Backfill Operations", "/pharmacy",
                "ADMINISTRATIVE/MAINTENANCE ONLY — requires explicit system-administrator authorisation. "
                + "Reconstruct missing BillFinanceDetail (BFD) and BillItemFinanceDetail (BIFD) records "
                + "on historical pharmacy bills. Always supply auditComment and approvedBy. "
                + "Do NOT execute these without administrator approval.",
                githubUrl(branch, "developer_docs/pharmacy/f15-bfd-backfill-guide.md"),
                new String[][]{
                    {"POST", "/pharmacy/backfill_bfd",      "Backfill missing BFD records for historical pharmacy adjustment bills"},
                    {"POST", "/pharmacy/backfill_grn_bifd", "Backfill missing BIFD/BFD records for historical Pharmacy GRN bills"},
                    {"POST", "/pharmacy/backfill_transfer_bifd", "Backfill missing BIFD/BFD records for historical pharmacy stock transfer issue/receive bills"},
                    {"POST", "/pharmacy/backfill_transfer_department_type", "Backfill missing departmentType on historical pharmacy transfer bills (issue/receive/cancellations/returns). Dry-run by default (apply=false); resolution: unanimous item types, then backwardReferenceBill, then billedBill"}
                });

        // ── Institution / Department / Sites ──────────────────────────────────
        appendModule(sb, "Institution Management", "/institutions",
                "Manage hospitals, clinics, and other healthcare institutions.",
                githubUrl(branch, "developer_docs/api/using-apis/API_INSTITUTION_DEPARTMENT_MANAGEMENT.md"),
                new String[][]{
                    {"GET",    "/institutions/search", "Search institutions by name"},
                    {"GET",    "/institutions/{id}",   "Get institution by ID"},
                    {"POST",   "/institutions",         "Create a new institution"},
                    {"PUT",    "/institutions/{id}",   "Update an institution"},
                    {"DELETE", "/institutions/{id}",   "Retire (soft-delete) an institution"}
                });

        appendModule(sb, "Department Management", "/departments",
                "Manage departments within institutions (wards, pharmacy, outpatient, etc.).",
                githubUrl(branch, "developer_docs/api/using-apis/API_INSTITUTION_DEPARTMENT_MANAGEMENT.md"),
                new String[][]{
                    {"GET",    "/departments/search", "Search departments by name or institution"},
                    {"GET",    "/departments/{id}",   "Get department by ID"},
                    {"POST",   "/departments",         "Create a new department"},
                    {"PUT",    "/departments/{id}",   "Update a department"},
                    {"DELETE", "/departments/{id}",   "Retire a department"},
                    {"GET",    "/departments/{id}/preferences", "Get department UserPreference settings (item-listing strategies)"},
                    {"PUT",    "/departments/{id}/preferences", "Update department UserPreference settings (partial; creates if absent)"},
                    {"GET",    "/departments/{id}/config", "List department-scoped ConfigOption key/value pairs"},
                    {"PUT",    "/departments/{id}/config", "Set a department-scoped ConfigOption. Body: {configKey, configValue, configValueType?}; creates the key if it doesn't exist yet for this department (configValueType, an OptionValueType name like BOOLEAN, is only used on create — inferred from configValue when omitted)"}
                });

        appendModule(sb, "Sites", "/sites",
                "Manage hospital sites (physical collection points or satellite locations). "
                + "A site is an Institution with institutionType=Site.",
                githubUrl(branch, "developer_docs/api/using-apis/API_SITES.md"),
                new String[][]{
                    {"GET",    "/sites/search",  "Search sites by name or code. Params: query, limit"},
                    {"GET",    "/sites/{id}",    "Get site by ID"},
                    {"POST",   "/sites",          "Create a new site. Fields: name, code, address, phone, email"},
                    {"PUT",    "/sites/{id}",    "Update a site"},
                    {"DELETE", "/sites/{id}",    "Retire (soft-delete) a site"}
                });

        // ── Staff / Consultants ───────────────────────────────────────────────
        appendModule(sb, "Consultant Management", "/channel/consultant",
                "List, create, and update consultant (doctor) records. "
                + "IMPORTANT: Uses the 'Token' header, not 'Finance'.",
                githubUrl(branch, "developer_docs/api/using-apis/API_CONSULTANT_MANAGEMENT.md"),
                new String[][]{
                    {"GET",  "/channel/consultant",      "List consultants. Supports query, page, size, specialityId."},
                    {"POST", "/channel/consultant",      "Create a new consultant. Required: name. Optional: title, sex, mobile, phone, fax, address, code, serialNo, specialityId, institutionId, registration, qualification, description. Returns already_exists/409 for duplicates by name+title."},
                    {"PUT",  "/channel/consultant/{id}", "Update an existing consultant by ID. Supports sex and returns 400 for invalid field values, 404 if not found."}
                });

        // ── Channel / Booking ─────────────────────────────────────────────────
        appendModule(sb, "Channel / Booking", "/channel",
                "Manage online doctor appointment bookings end-to-end: browse specialties, hospitals, doctors and sessions, then create, edit, complete or cancel bookings. "
                + "IMPORTANT: Uses the 'Token' header (not 'Finance'). Wrong booking parameters can create bad appointments — always confirm session availability before saving.",
                githubUrl(branch, "developer_docs/api/using-apis/API_CHANNEL_BOOKING.md"),
                new String[][]{
                    {"POST", "/channel/specializations",    "List all medical specialties available for booking"},
                    {"POST", "/channel/hospitals",          "List hospitals/institutions available for a booking channel"},
                    {"POST", "/channel/doctors",            "List doctors filtered by speciality and booking channel"},
                    {"POST", "/channel/doctorAvailability", "Check a doctor's available sessions for a given date"},
                    {"POST", "/channel/doctorSessions",     "List all upcoming sessions for a doctor"},
                    {"POST", "/channel/doctorSession",      "Get details of a single session by ID"},
                    {"POST", "/channel/save",               "Create a new appointment booking"},
                    {"POST", "/channel/edit",               "Edit an existing booking"},
                    {"POST", "/channel/complete",           "Mark a booking as complete/attended"},
                    {"POST", "/channel/channelHistoryList", "Get appointment booking history"},
                    {"POST", "/channel/channelHistoryByRef","Get a booking by its reference number"},
                    {"POST", "/channel/cancellation",       "Cancel an existing booking"}
                });

        // ── Staff ─────────────────────────────────────────────────────────────
        appendModule(sb, "Staff", "/staff",
                "CRUD for HMIS Staff records. "
                + "GET lists active staff (query, departmentId, size). "
                + "POST creates a staff member (required: name; optional: code, designation label, departmentId, institutionId) and auto-creates a linked Person. "
                + "PUT partial update (name, code, designation, departmentId, institutionId). "
                + "DELETE soft-retires a staff record. "
                + "Link staff to a user: PUT /users/{userId}/staff with body {staffId}. "
                + "Create user with pre-linked staff: POST /users with optional staffId field.",
                null,
                new String[][]{
                    {"GET",    "/staff",           "List active staff. Filters: query, departmentId, size"},
                    {"GET",    "/staff/{id}",      "Get a single staff record by ID"},
                    {"POST",   "/staff",           "Create staff (required: name; optional: code, designation, departmentId, institutionId)"},
                    {"PUT",    "/staff/{id}",      "Partial update of staff (name, code, designation, departmentId, institutionId)"},
                    {"DELETE", "/staff/{id}",      "Soft-retire a staff record"},
                    {"PUT",    "/users/{id}/staff","Link an existing Staff to a WebUser (body: {staffId})"}
                });

        // ── Users / Roles / Privileges ────────────────────────────────────────
        appendModule(sb, "User Management", "/users",
                "Create, read, update, and retire HMIS web users. Manage passwords, loggable departments, "
                + "and department-scoped privilege assignments. Create/update supports loginPage and optional staffId. "
                + "Use /users/privileges/available to discover valid privilege names. "
                + "DELETE /{id}/departments/{assignmentId} removes one loggable department. "
                + "DELETE /{id}/departments/{deptId}/privileges bulk-revokes all privileges for a department. "
                + "POST /{id}/departments/{deptId}/privileges/all grants every privilege for a department. "
                + "POST /{id}/privileges/all with optional body {departmentIds:[...]} grants every privilege across multiple departments at once.\n\n"
                + "Role-template operations: roles (WebUserRole) are admin-time templates only — runtime behavior "
                + "(privilege checks, login-page resolution, icons, subscriptions) reads user-level records exclusively. "
                + "These endpoints stamp/reset a user's own records FROM a role template; they never change runtime behavior directly. "
                + "aspects (default [\"PRIVILEGES\"]): PRIVILEGES, ICONS, SUBSCRIPTIONS, LOGIN_PAGE. "
                + "RESET converges the user's records to exactly the template (retires extras, adds missing); roleId omitted defaults to the "
                + "user's own WebUser.role and 400s if the user has none. EXPAND adds template records the user lacks, leaving extras untouched "
                + "(roleId required). NARROW retires the user's records that match the template, leaving non-template records untouched "
                + "(roleId required). Any single-user call with preview=true returns counts (added/retired per aspect) without writing. "
                + "Bulk operations (POST /users/bulk/role-operations) target either explicit userIds or a {roleId?, departmentId?} filter "
                + "(userIds wins) and use a two-step safety gate: call once with preview=true to see the resolved user count and per-aspect "
                + "totals (capped at first 200 users), then repeat the identical call with confirm=true to actually apply — calling with "
                + "neither preview nor confirm is rejected. GET /users/roles lists active roles with template summary counts.\n\n"
                + "POST /users/{id}/force-password-reset flags needToResetPassword=true without requiring a new password value — "
                + "use this to force a specific account to reset on next login when you don't want to set (or don't know) an actual "
                + "new password; distinct from /reset-password. GET /users/password-status (optional ?from=&to=, yyyy-MM-dd) reports "
                + "lastPasswordResetAt and needToResetPassword for every active user, for auditing password-expiration policy coverage "
                + "or answering 'who has reset within this period' questions.",
                githubUrl(branch, "developer_docs/api/using-apis/API_USER_MANAGEMENT.md"),
                new String[][]{
                    {"GET",    "/users",                          "List users. Filters: query, departmentId, page, size"},
                    {"POST",   "/users",                          "Create a new user (optional staffId links Staff at creation)"},
                    {"GET",    "/users/{id}",                     "Get user by ID"},
                    {"PUT",    "/users/{id}",                     "Update user details"},
                    {"DELETE", "/users/{id}",                     "Retire (soft-delete) a user"},
                    {"POST",   "/users/{id}/reset-password",      "Admin reset of user password"},
                    {"POST",   "/users/{id}/change-password",     "User changes own password"},
                    {"GET",    "/users/{id}/privileges",          "List privileges for a user"},
                    {"POST",   "/users/{id}/privileges",          "Assign privileges to a user; departmentId is required"},
                    {"POST",   "/users/{id}/departments/{departmentId}/privileges/category", "Assign privileges by category for one department"},
                    {"DELETE", "/users/{id}/privileges/{privilegeId}", "Remove one privilege assignment from a user"},
                    {"GET",    "/users/{id}/departments",         "List loggable departments for a user"},
                    {"POST",   "/users/{id}/departments",         "Assign a loggable department to a user"},
                    {"GET",    "/users/privileges/available",     "List all valid privilege enum names"},
                    {"POST",   "/users/bulk-privileges",                              "Bulk-assign privileges to multiple users at once"},
                    {"DELETE", "/users/{id}/departments/{assignmentId}",             "Revoke a loggable department assignment (by WebUserDepartment id)"},
                    {"DELETE", "/users/{id}/departments/{departmentId}/privileges",  "Bulk-revoke all active privileges for a user scoped to a department"},
                    {"POST",   "/users/{id}/departments/{departmentId}/privileges/all", "Assign every Privileges enum value to a user for a department (skips duplicates)"},
                    {"PUT",    "/users/{id}/staff",               "Link an existing Staff record to the user (body: {staffId})"},
                    {"POST",   "/users/{id}/privileges/all",      "Assign every privilege across supplied departmentIds (or all loggable depts). Returns per-dept summary"},
                    {"POST",   "/users/{id}/role/reset",          "Reset a user's aspects to a role template (roleId optional; defaults to the user's own role)"},
                    {"POST",   "/users/{id}/role/expand",         "Add role-template records the user lacks (roleId required)"},
                    {"POST",   "/users/{id}/role/narrow",         "Retire the user's records that match a role template (roleId required)"},
                    {"POST",   "/users/bulk/role-operations",     "Bulk RESET/EXPAND/NARROW for many users; preview=true then confirm=true"},
                    {"GET",    "/users/roles",                    "List active roles with template summary counts (privileges/icons/subscriptions, template login page)"},
                    {"PUT",    "/users/{id}/login-page",          "Upsert the user's default login page for a department (body: {departmentId, loginPage})"},
                    {"DELETE", "/users/{id}/login-page/{departmentId}", "Retire the user's default login-page override for a department"},
                    {"POST",   "/users/{id}/force-password-reset", "Flag needToResetPassword=true without supplying a new password (distinct from reset-password)"},
                    {"GET",    "/users/password-status",          "Report lastPasswordResetAt and needToResetPassword per active user. Filters: from, to (yyyy-MM-dd)"}
                });

        appendModule(sb, "User Roles", "/user-roles",
                "Create and manage user roles. Assign privileges to roles for role-based access control.",
                githubUrl(branch, "developer_docs/api/using-apis/API_USER_MANAGEMENT.md"),
                new String[][]{
                    {"GET",    "/user-roles",                     "List all user roles"},
                    {"POST",   "/user-roles",                     "Create a new role"},
                    {"GET",    "/user-roles/{id}",                "Get role by ID"},
                    {"PUT",    "/user-roles/{id}",                "Update a role"},
                    {"DELETE", "/user-roles/{id}",                "Retire a role"},
                    {"GET",    "/user-roles/{id}/privileges",     "List privileges assigned to a role"},
                    {"POST",   "/user-roles/{id}/privileges",     "Assign a privilege to a role"}
                });

        appendModule(sb, "Subscriptions", "/subscriptions",
                "Manage notification trigger subscriptions (who receives which notification, in which department). "
                + "An application-wide subscription (null department) matches every department across the whole application.",
                null,
                new String[][]{
                    {"GET",    "/subscriptions",                "List subscriptions (filters: triggerType, userId, departmentId, applicationWide)"},
                    {"GET",    "/subscriptions/trigger-types",  "List all available TriggerType values (name, label, medium, parent)"},
                    {"POST",   "/subscriptions",                "Create a subscription (userId, triggerType, and departmentId OR applicationWide). Returns already_exists on duplicate"},
                    {"DELETE", "/subscriptions/{id}",           "Soft-retire a subscription by ID"}
                });

        // ── Finance ───────────────────────────────────────────────────────────
        appendModule(sb, "Finance - Balance History", "/balance_history",
                "Retrieve financial balance history: drawer entries, patient deposits, agent histories, staff welfare.",
                githubUrl(branch, "developer_docs/api/using-apis/API_BALANCE_HISTORY.md"),
                new String[][]{
                    {"GET", "/balance_history/drawer_entries",         "Get cash drawer entries for a date range"},
                    {"GET", "/balance_history/patient_deposits",        "Get patient deposit records"},
                    {"GET", "/balance_history/agent_histories",         "Get agent financial history records"},
                    {"GET", "/balance_history/staff_welfare_histories", "Get staff welfare financial history"}
                });

        appendModule(sb, "Finance - Bill Data Correction", "/bill_data_correction",
                "Apply corrections and adjustments to financial bill records.",
                githubUrl(branch, "developer_docs/api/using-apis/API_BILL_DATA_CORRECTION.md"),
                new String[][]{
                    {"POST", "/bill_data_correction", "Apply corrections to bill data"}
                });

        appendModule(sb, "Finance - Costing Data", "/costing_data",
                "Retrieve billing and costing data for financial analysis and reporting.",
                githubUrl(branch, "developer_docs/api/using-apis/API_COSTING_DATA.md"),
                new String[][]{
                    {"GET", "/costing_data/last_bill",                    "Get the most recent bill"},
                    {"GET", "/costing_data/bill",                          "Get bills for a date range"},
                    {"GET", "/costing_data/by_bill_number/{bill_number}", "Get a specific bill by bill number"},
                    {"GET", "/costing_data/by_bill_id/{bill_id}",         "Get a specific bill by internal ID"}
                });

        appendModule(sb, "Finance - Legacy Bill Query", "/finance",
                "Legacy bill query endpoints. Use for category-based filtering or simple date-range queries. "
                + "Prefer /costing_data for richer detail. Date format: dd-MM-yyyy; for ranges: dd-MM-yyyy-HH:mm:ss.",
                githubUrl(branch, "developer_docs/api/using-apis/API_FINANCE_LEGACY.md"),
                new String[][]{
                    {"GET", "/finance/bill",                                              "Get all bills for today"},
                    {"GET", "/finance/bill/{date}",                                       "Get bills for a specific date (dd-MM-yyyy)"},
                    {"GET", "/finance/bill/{from}/{to}",                                  "Get bills for a date range"},
                    {"GET", "/finance/bill_item",                                         "Get all bills with line items for today"},
                    {"GET", "/finance/bill_item/{date}",                                  "Get bills with line items for a specific date"},
                    {"GET", "/finance/bill_item/{from}/{to}",                             "Get bills with line items for a date range"},
                    {"GET", "/finance/bill_item_cat/{bill_category}",                     "Get bills filtered by BillType category (today)"},
                    {"GET", "/finance/bill_item_cat/{date}/{bill_category}",              "Get bills by category for a specific date"},
                    {"GET", "/finance/bill_item_cat/{from}/{to}/{bill_category}",         "Get bills by category for a date range"},
                    {"GET", "/finance/bill/search?billNumber={billNumber}",               "Look up bills by bill number (insId or deptId match)"}
                });

        appendModule(sb, "Finance - QuickBooks Export", "/qb",
                "Export HMIS financial data for QuickBooks synchronisation. All endpoints use incremental sync: supply the last synced record ID and a start date to retrieve the next batch (up to 2500 records). Dates in yyyy-MM-dd format.",
                githubUrl(branch, "developer_docs/api/using-apis/API_QUICKBOOKS.md"),
                new String[][]{
                    {"GET", "/qb/last_invoice_id/{institution_code}/{last_date}",              "Get highest bill ID on or after last_date — use as start before paginating"},
                    {"GET", "/qb/cInvList/{institution_code}/{last_invoice_id}/{last_date}",   "Cash-paid invoices"},
                    {"GET", "/qb/invList/{institution_code}/{last_invoice_id}/{last_date}",    "Credit-paid outpatient invoices and inpatient final bills"},
                    {"GET", "/qb/salesRetList/{institution_code}/{last_invoice_id}/{last_date}","Sales return / voided invoices"},
                    {"GET", "/qb/grnList/{institution_code}/{last_grn_id}/{last_date}",         "Pharmacy Goods Received Notes"},
                    {"GET", "/qb/grnRetList/{institution_code}/{last_return_grn_id}/{last_date}","GRN returns"},
                    {"GET", "/qb/wcList/{institution_code}/{last_return_grn_id}/{last_date}",   "Write-off and stock correction entries"},
                    {"GET", "/qb/jurList/{institution_code}/{last_return_grn_id}/{last_date}",  "Journal entries"},
                    {"GET", "/qb/cusPayList/{institution_code}/{last_payment_id}/{last_date}",  "Customer payment records"},
                    {"GET", "/qb/paymentreturn/{institution_code}/{last_return_payment_id}",    "Payment return / refund records"}
                });

        // ── SAP Integration ───────────────────────────────────────────────────
        appendModule(sb, "SAP Integration - Billing", "/sap/billing",
                "Push HMIS bills to SAP S/4HANA Cloud FI as journal entries, and receive payment confirmations from SAP. "
                + "Requires SAP integration to be enabled via ConfigOption keys. "
                + "All endpoints use the Finance header.",
                null,
                new String[][]{
                    {"POST", "/sap/billing/push/{billId}",          "Push an HMIS bill to SAP FI as a journal entry (debit AR, credit revenue per line item)"},
                    {"GET",  "/sap/billing/status/{billId}",        "Get the SAP push status and SAP document number for a bill"},
                    {"POST", "/sap/billing/confirm",                "Receive a payment confirmation webhook from SAP (body: sapDocumentNumber, hmsBillReference, amount, currency, postingDate)"},
                    {"GET",  "/sap/billing/confirm/status/{billId}", "Get the SAP payment confirmation status for a bill"}
                });

        appendModule(sb, "SAP Integration - Inventory", "/sap/inventory",
                "Fetch SAP S/4HANA Cloud MM goods-receipt material documents and match them to HMIS pharmacy items. "
                + "Read-only audit sync — matches SAP materials to HMIS Item master by code or barcode field (configurable). "
                + "Does not create GRN bills; pharmacy GRN workflows handle actual stock updates. "
                + "fromDate defaults to last-sync watermark or N-days-ago fallback; watermark advances only on forward syncs.",
                null,
                new String[][]{
                    {"GET", "/sap/inventory/sync", "Trigger SAP MM goods-receipt sync. Query params: fromDate (yyyy-MM-dd, optional), toDate (yyyy-MM-dd, optional)"}
                });

        appendModule(sb, "Admission Number Counters", "/admission-numbers",
                "View or reset the BHT/OPD-card admission-number sequence counter for a given admission type (and institution, if institution-based numbering is enabled). Use this only when staff have manually corrected a printed BHT/OPD-card number and need the system's next auto-generated number to continue from that correction. This resets a live, shared numbering sequence used by all staff admitting patients under this admission type — before calling PUT, always state the current last/next number (from GET) and the requested new last/next number back to the user, and wait for their explicit confirmation in the same conversation. Never call PUT speculatively or without that confirmation.",
                null,
                new String[][]{
                    {"GET", "/admission-numbers", "View the current counter and what the next generated number would be. Params: admissionTypeId (required), institutionId (optional)"},
                    {"PUT", "/admission-numbers", "Reset the counter to an explicit corrected value so the next generated number is correction+1. Requires explicit user confirmation of the old/new values before calling. Params: admissionTypeId (required), institutionId (optional). Body: {lastAdmissionNumber}"}
                });

        // ── Clinical ──────────────────────────────────────────────────────────
        appendModule(sb, "Clinical - Metadata", "/clinical/metadata",
                "Manage EMR clinical master data. Required param: type. "
                + "Types: symptom, sign, diagnosis, procedure, plan, vocabulary, "
                + "race, religion, blood_group, civil_status, employment, relationship. "
                + "POST returns success/already_exists (with id)/error. "
                + "PUT and DELETE use /{id} and work across all types.",
                null,
                new String[][]{
                    {"GET",    "/clinical/metadata?type=X",    "List entries of the given type. Supports query, page, size"},
                    {"POST",   "/clinical/metadata?type=X",    "Create a new entry. Body: {name, code, description}. Returns already_exists with id if duplicate name"},
                    {"PUT",    "/clinical/metadata/{id}",      "Update an entry by ID. Body: {name, code, description} (all optional)"},
                    {"DELETE", "/clinical/metadata/{id}",      "Soft-delete an entry by ID"}
                });

        appendModule(sb, "Clinical - Favourite Medicines", "/clinical/favourite_medicines",
                "Manage clinician favourite medicine templates and favourite-diagnosis "
                + "medicine suggestions (PrescriptionTemplate types FavouriteMedicine / FavouriteDiagnosis). "
                + "POST/GET accept type=FavouriteMedicine (default) or type=FavouriteDiagnosis. "
                + "For FavouriteDiagnosis, forItemName (resolved via /entities/diagnoses) is required "
                + "and is set as the diagnosis (forItem); itemName/itemType is the suggested medicine. "
                + "/validate (bulk entity validation) is live. "
                + "/parse and /suggest are not yet implemented (return 501).",
                githubUrl(branch, "developer_docs/api/using-apis/API_CLINICAL_FAVOURITE_MEDICINES.md"),
                new String[][]{
                    {"GET",    "/clinical/favourite_medicines",              "List favourite medicine/diagnosis templates. Use type=FavouriteDiagnosis for diagnosis suggestions"},
                    {"POST",   "/clinical/favourite_medicines",              "Create a new template. Set type=FavouriteDiagnosis + forItemName=<diagnosis name> for diagnosis suggestions"},
                    {"GET",    "/clinical/favourite_medicines/{id}",         "Get template by ID"},
                    {"PUT",    "/clinical/favourite_medicines/{id}",         "Update a template"},
                    {"DELETE", "/clinical/favourite_medicines/{id}",         "Retire a template"},
                    {"POST",   "/clinical/favourite_medicines/parse",        "Not implemented (501) — reserved for future natural language parsing"},
                    {"POST",   "/clinical/favourite_medicines/suggest",      "Not implemented (501) — reserved for future auto-suggest"},
                    {"POST",   "/clinical/favourite_medicines/validate",     "Bulk-validate a set of medicine entities"},
                    {"GET",    "/clinical/favourite_medicines/entities/vtms","List/search Virtual Therapeutic Moieties"},
                    {"GET",    "/clinical/favourite_medicines/entities/amps", "List/search Actual Medicinal Products"},
                    {"GET",    "/clinical/favourite_medicines/entities/diagnoses", "List/search diagnoses (ClinicalEntity, Disease_or_Syndrome) for use as forItemName"}
                });

        // ── FHIR ──────────────────────────────────────────────────────────────
        appendModule(sb, "FHIR - Financial Data", "/fhir",
                "HL7 FHIR R5-compliant access to invoices, GRN records, payments, and returns. Uses 'Finance' header.",
                githubUrl(branch, "developer_docs/api/using-apis/API_FHIR.md"),
                new String[][]{
                    {"GET", "/fhir/cash_invoice/{institution_code}/{last_invoice_id}",           "Get cash invoices newer than last_invoice_id"},
                    {"GET", "/fhir/credit_invoice/{institution_code}/{last_invoice_id}",         "Get credit invoices newer than last_invoice_id"},
                    {"GET", "/fhir/invoicereturn/{institution_code}/{last_return_invoice_id}",   "Get invoice returns newer than last_return_invoice_id"},
                    {"GET", "/fhir/grn/{institution_code}/{last_grn_id}",                        "Get GRN records newer than last_grn_id"},
                    {"GET", "/fhir/grnreturn/{institution_code}/{last_return_grn_id}",           "Get GRN returns newer than last_return_grn_id"},
                    {"GET", "/fhir/payment/{institution_code}/{last_payment_id}",                "Get payment records newer than last_payment_id"},
                    {"GET", "/fhir/paymentreturn/{institution_code}/{last_return_payment_id}",   "Get payment return / refund records"}
                });

        appendModule(sb, "FHIR - Patient", "/fhir/Patient",
                "HL7 FHIR R5 Patient resource. Authentication uses 'FHIR' header (not 'Finance').",
                githubUrl(branch, "developer_docs/api/using-apis/API_FHIR.md"),
                new String[][]{
                    {"GET",  "/fhir/Patient",      "Search patients (supported parameters: name, phone, identifier)"},
                    {"GET",  "/fhir/Patient/{id}", "Read a patient by ID"},
                    {"POST", "/fhir/Patient",      "Create a new patient"},
                    {"PUT",  "/fhir/Patient/{id}", "Update a patient"}
                });

        // ── LIMS ──────────────────────────────────────────────────────────────
        appendModule(sb, "LIMS - Laboratory (/lims, /middleware, /limsmw)", "/lims",
                "Three resources for laboratory integration. "
                + "/lims: sample barcodes and legacy credential checks (URL-embedded credentials). "
                + "/middleware: analyzer middleware for test orders and result ingestion (JSON body credentials). "
                + "/limsmw: HL7/Sysmex/observation processing (HTTP Basic Auth). "
                + "CAUTION: result-write endpoints (/middleware/test_results, /limsmw/observation, /limsmw/sysmex, /limsmw/limsProcessAnalyzerMessage) write into patient records — never call manually.",
                githubUrl(branch, "developer_docs/api/using-apis/API_LIMS.md"),
                new String[][]{
                    {"POST", "/lims/login/mw",                                          "Authenticate a middleware client (JSON body)"},
                    {"GET",  "/lims/samples/login/{username}/{password}",               "Legacy credential check (URL params)"},
                    {"GET",  "/lims/samples/{billId}/{username}/{password}",            "Get sample barcodes for a bill"},
                    {"GET",  "/lims/samples1/{billId}/{username}/{password}",           "Get sample barcodes (enhanced, preferred)"},
                    {"GET",  "/lims/middleware/{machine}/{message}/{username}/{password}","Send raw analyzer message"},
                    {"GET",  "/middleware",                                              "Middleware health check"},
                    {"POST", "/middleware/test_orders_for_sample_requests",             "Get test orders for sample IDs"},
                    {"POST", "/middleware/test_results",                                "Push analyzer results into HMIS (WRITE — use with care)"},
                    {"GET",  "/limsmw/test",                                            "LIMS middleware health check"},
                    {"POST", "/limsmw/observation",                                     "Submit a single observation result (WRITE)"},
                    {"POST", "/limsmw/sysmex",                                          "Receive Sysmex ASTM message (HTTP Basic Auth, WRITE)"},
                    {"POST", "/limsmw/limsProcessAnalyzerMessage",                      "Process HL7 analyzer message (HTTP Basic Auth, WRITE)"},
                    {"POST", "/limsmw/login",                                           "Authenticate a middleware client"}
                });

        appendModule(sb, "LIMS - Report Formats (Common Template)", "/report-formats",
                "The rows printed on every lab report of a given format: the patient-details block, "
                + "the signature block and the footer. The Investigation Format API covers only the rows "
                + "of one investigation and cannot reach these. Geometry is percentage-based "
                + "(riTop, riLeft, riWidth, riHeight) with riFontSize in points — these are the fields to "
                + "nudge when a hospital prints onto pre-printed stationery. A PUT applies only the fields "
                + "it carries, so one coordinate can be moved on its own.",
                githubUrl(branch, "developer_docs/api/using-apis/API_REPORT_FORMATS.md"),
                new String[][]{
                    {"GET",    "/report-formats",                              "List report formats with their template row counts"},
                    {"GET",    "/report-formats/{categoryId}/items",           "List a format's common-template rows"},
                    {"GET",    "/report-formats/{categoryId}/items/{itemId}",  "Read one row"},
                    {"POST",   "/report-formats/{categoryId}/items",           "Add a row (name required)"},
                    {"PUT",    "/report-formats/{categoryId}/items/{itemId}",  "Update a row (only the fields sent are applied)"},
                    {"DELETE", "/report-formats/{categoryId}/items/{itemId}",  "Retire (soft-delete) a row"}
                });

        // ── Membership ────────────────────────────────────────────────────────
        appendModule(sb, "Membership", "/apiMembership",
                "Manage membership schemes, patient registration under a membership, and membership billing.",
                githubUrl(branch, "developer_docs/api/using-apis/API_MEMBERSHIP.md"),
                new String[][]{
                    {"GET", "/apiMembership/banks",                                                                 "List available bank institutions for payment"},
                    {"GET", "/apiMembership/savePatient/{title}/{name}/{sex}/{dob}/{address}/{phone}/{nic}",         "Register a new patient under the membership scheme"},
                    {"GET", "/apiMembership/patient/{patient_id}",                                                  "Get patient details by internal ID"},
                    {"GET", "/apiMembership/serviceValue",                                                           "Get membership service fee, VAT, and total payable amount"}
                });

        // ── Pricing / Collecting Centre Fees ─────────────────────────────────
        appendModule(sb, "Collecting Centre Fees", "/pricing/collecting_centre_fees",
                "Manage item fees for collecting centres (view from the centre perspective). "
                + "GET lists active fees for a centre. POST adds a new fee. PUT updates a fee. "
                + "DELETE /{feeId} retires a single fee. DELETE ?institutionId=X retires all fees for a centre. "
                + "POST /recalculate?institutionId=X recalculates item totals after bulk changes.",
                null,
                new String[][]{
                    {"GET",    "/pricing/collecting_centre_fees?institutionId=X",             "List active fees for a collecting centre. Optional: query, limit"},
                    {"POST",   "/pricing/collecting_centre_fees",                              "Add a new fee. Body: collectingCentreId, itemId, name, feeType, fee, ffee, departmentId, discountAllowed"},
                    {"PUT",    "/pricing/collecting_centre_fees/{feeId}",                      "Update a fee. Body: name, fee, ffee, feeType, departmentId, discountAllowed (all optional)"},
                    {"DELETE", "/pricing/collecting_centre_fees/{feeId}",                      "Soft-retire a single fee. Optional query param: retireComments"},
                    {"DELETE", "/pricing/collecting_centre_fees?institutionId=X",              "Retire ALL active fees for a collecting centre. Optional query param: retireComments"},
                    {"POST",   "/pricing/collecting_centre_fees/recalculate?institutionId=X",  "Recalculate item totals for all items with fees for this centre"}
                });

        // ── Inward / Admissions ───────────────────────────────────────────────
        appendModule(sb, "Inward / Admissions", "/apiInward",
                "Access inpatient admission records and process payments for admitted patients.",
                githubUrl(branch, "developer_docs/api/using-apis/API_INWARD.md"),
                new String[][]{
                    {"GET",  "/apiInward/admissions",                                            "List active inpatient admissions"},
                    {"GET",  "/apiInward/admissions/byPhone/{phone}",                            "Find admission by patient phone number"},
                    {"GET",  "/apiInward/banks",                                                  "List available banks/payment institutions"},
                    {"GET",  "/apiInward/validateAdmission/{bht_no}/{phone}",                    "Validate BHT number and phone before payment"},
                    {"POST", "/apiInward/payment",                                                "Process online settlement payment for admitted patient (fields: bht_no, bank_id, reference_no, amount, payment_date)"},
                    {"GET",  "/apiInward/payment/{bht_no}/{bank_id}/{credit_card_ref}/{amount}", "Legacy GET-based payment endpoint"}
                });

        // ── Admission Search ──────────────────────────────────────────────────
        appendModule(sb, "Admission Search", "/inward/admissions",
                "General-purpose admission search — unlike /apiInward/admissions (a financial worklist "
                + "scoped to unpaid/open admissions, capped at 20 rows), this lists all currently active "
                + "(not-discharged) admissions, or searches past or current admissions by BHT, patient "
                + "name, MRN/PHN, phone, or NIC, with no financial scoping and no row cap (paginated).",
                githubUrl(branch, "developer_docs/api/using-apis/API_ADMISSION_DETAILS.md"),
                new String[][]{
                    {"GET", "/inward/admissions", "Search/list admissions. Params: status (default "
                        + "ADMITTED_BUT_NOT_DISCHARGED; also DISCHARGED_BUT_FINAL_BILL_NOT_COMPLETED, "
                        + "DISCHARGED_AND_FINAL_BILL_COMPLETED, ANY_STATUS), bhtNo, patientName, mrn, "
                        + "phone, nic, admissionTypeId, institutionId, departmentId, fromDate, toDate "
                        + "(yyyy-MM-dd HH:mm:ss, both required together), page (default 1), size (default 50, max 200)"}
                });

        // ── Inward Discount Matrix ────────────────────────────────────────────
        appendModule(sb, "Inward Discount Matrix", "/inward-discount-matrix",
                "Manage inward discount matrix entries (backs three UI pages for service/investigation, pharmacy, and room charges). "
                + "Use scope=service or scope=pharmacy to choose the category universe. "
                + "Optional creditCompanyId creates a CC-specific row; generic (no-CC) rows are the fallback. "
                + "POST rejects duplicates with 409 + existing id. "
                + "Lookup sub-paths resolve names to IDs.",
                null,
                new String[][]{
                    {"GET",    "/inward-discount-matrix?scope=X",                               "List entries. Filters: scope, departmentId, categoryId, admissionTypeId, paymentSchemeId, paymentMethod, creditCompanyId, limit"},
                    {"GET",    "/inward-discount-matrix/{id}",                                   "Fetch one entry"},
                    {"POST",   "/inward-discount-matrix",                                         "Create. Body: scope (required), discountPercent (required), paymentSchemeId, departmentId, categoryId OR categoryIds (array, bulk: one row per category, duplicates skipped), admissionTypeId, paymentMethod, creditCompanyId. scope=room: inwardChargeType(s) + optional roomCategoryId(s) instead of categories"},
                    {"PUT",    "/inward-discount-matrix/{id}",                                   "Update. Body fields all optional; send null to clear a field"},
                    {"DELETE", "/inward-discount-matrix/{id}",                                   "Soft-retire entry. Optional: retireComments"},
                    {"GET",    "/inward-discount-matrix/admission-types/search?query=",          "AdmissionType name → id lookup"},
                    {"GET",    "/inward-discount-matrix/payment-schemes/search?query=",           "PaymentScheme name → id lookup"},
                    {"GET",    "/inward-discount-matrix/pharmaceutical-item-categories/search?query=", "PharmaceuticalItemCategory name → id lookup"},
                    {"GET",    "/inward-discount-matrix/payment-methods",                         "List PaymentMethod enum values"},
                    {"GET",    "/inward-discount-matrix/credit-companies/search?query=",          "Credit company (Institution) name → id lookup"}
                });

        // ── Inward Price Adjustment (Margin) Matrix ───────────────────────────
        appendModule(sb, "Inward Price Adjustment", "/inward-price-adjustment",
                "Manage inward price adjustment (margin/service charge) matrix entries for service, investigation, and pharmacy. "
                + "Each row maps a gross-value price range (fromPrice, toPrice) to a margin %. "
                + "Optional creditCompanyId creates a CC-specific row; generic (no-CC) rows are the fallback. "
                + "POST rejects duplicates with 409 + existing id.",
                null,
                new String[][]{
                    {"GET",    "/inward-price-adjustment?scope=X",                               "List entries. Filters: scope, departmentId, categoryId, paymentMethod, creditCompanyId, limit"},
                    {"GET",    "/inward-price-adjustment/{id}",                                   "Fetch one entry"},
                    {"POST",   "/inward-price-adjustment",                                         "Create. Body: scope (required), fromPrice (required), toPrice (required), margin (required), departmentId, categoryId, paymentMethod, creditCompanyId"},
                    {"PUT",    "/inward-price-adjustment/{id}",                                   "Update. Body fields all optional"},
                    {"DELETE", "/inward-price-adjustment/{id}",                                   "Soft-retire entry. Optional: retireComments"},
                    {"GET",    "/inward-price-adjustment/categories/search?scope=X&query=",       "Category name → id lookup (requires scope)"},
                    {"GET",    "/inward-price-adjustment/departments/search?query=",              "Department name → id lookup"},
                    {"GET",    "/inward-price-adjustment/payment-methods",                         "List PaymentMethod enum values"},
                    {"GET",    "/inward-price-adjustment/credit-companies/search?query=",          "Credit company name → id lookup"},
                    {"GET",    "/inward-price-adjustment/diagnose?itemId=&departmentId=&paymentMethod=&patientEncounterId=&price=", "Explain whether inward service-charge margin will be applied for an item, with a per-condition pass/fail breakdown"}
                });

        // ── Price Matrix Inward (Flat DTO, audit-logged) ──────────────────────
        appendModule(sb, "Price Matrix Inward", "/price-matrix/inward",
                "Manage InwardPriceAdjustment (margin/service charge) matrix entries with flat DTO format. "
                + "All create/update/retire actions are audit-logged (PRICE_MATRIX_CREATED/UPDATED/RETIRED). "
                + "Supports departmentId, categoryId, paymentMethod, margin, discountPercent, fromPrice, toPrice, admissionTypeId, creditCompanyId. "
                + "POST rejects duplicates with 409 + existing id.",
                null,
                new String[][]{
                    {"GET",    "/price-matrix/inward?departmentId=&categoryId=&paymentMethod=&limit=", "List entries. Filters: departmentId, categoryId, paymentMethod, limit (default 50)"},
                    {"GET",    "/price-matrix/inward/{id}",                                   "Fetch one entry (flat DTO with departmentId/departmentName etc.)"},
                    {"POST",   "/price-matrix/inward",                                         "Create. Body: departmentId (required), categoryId (required), paymentMethod, margin, discountPercent, fromPrice, toPrice, admissionTypeId, creditCompanyId"},
                    {"PUT",    "/price-matrix/inward/{id}",                                   "Update. Body fields all optional — only supplied fields updated"},
                    {"DELETE", "/price-matrix/inward/{id}",                                   "Soft-retire entry. Optional: retireComments (query param)"}
                });

        appendModule(sb, "Inward Room Management", "/inward/room-categories, /inward/rooms, /inward/room-facility-charges",
                "Manage inward room master data: room categories, rooms, and room facility charges (fee configurations). "
                + "POST returns 409 with existing id when a duplicate name exists.",
                githubUrl(branch, "developer_docs/api/using-apis/API_INWARD_ROOM.md"),
                new String[][]{
                    {"GET",    "/inward/room-categories",          "List room categories. Filters: query, size"},
                    {"GET",    "/inward/room-categories/{id}",     "Fetch one room category"},
                    {"POST",   "/inward/room-categories",          "Create room category. Body: name (required), code, description"},
                    {"PUT",    "/inward/room-categories/{id}",     "Update room category"},
                    {"DELETE", "/inward/room-categories/{id}",     "Soft-retire room category"},
                    {"GET",    "/inward/rooms",                    "List rooms. Filters: query, roomCategoryId, size"},
                    {"GET",    "/inward/rooms/{id}",               "Fetch one room"},
                    {"POST",   "/inward/rooms",                    "Create room. Body: name (required), code, description, roomCategoryId, filled"},
                    {"PUT",    "/inward/rooms/{id}",               "Update room"},
                    {"DELETE", "/inward/rooms/{id}",               "Soft-retire room"},
                    {"GET",    "/inward/room-facility-charges",    "List room facility charges. Filters: query, roomId, roomCategoryId, size"},
                    {"GET",    "/inward/room-facility-charges/{id}", "Fetch one room facility charge"},
                    {"POST",   "/inward/room-facility-charges",    "Create room facility charge. Body: name (required), roomId, roomCategoryId, departmentId, charge fields, timedItemFee fields"},
                    {"PUT",    "/inward/room-facility-charges/{id}", "Update room facility charge"},
                    {"DELETE", "/inward/room-facility-charges/{id}", "Soft-retire room facility charge"},
                    {"GET",    "/inward/room-facility-charges/{id}/timed-items", "List TimedItems attached to a room facility charge"},
                    {"POST",   "/inward/room-facility-charges/{id}/timed-items", "Attach a TimedItem. Body: timedItemId (required)"},
                    {"DELETE", "/inward/room-facility-charges/{id}/timed-items/{linkId}", "Soft-retire a TimedItem attachment"}
                });

        appendModule(sb, "Inward - Item Requests", "/itemrequests",
                "External systems submit item/service requests (meals like Breakfast/Lunch/Dinner as InwardService "
                + "items, and stock items like Water Bottle/Tea/Milk/Sugar) against a patient's active BHT. Requests "
                + "are saved Pending (no charge, no stock movement) and routed to a target department's in-app "
                + "approval queue. A department user approves (charges the BHT and deducts stock atomically, failing "
                + "the whole approval if any line has insufficient stock) or rejects (records a reason) the request "
                + "via a JSF approval page — approval/rejection is in-app only and is NOT exposed by this API. "
                + "External systems poll GET /{id} for status: PENDING, APPROVED, REJECTED, CANCELLED.",
                null,
                new String[][]{
                    {"POST", "/itemrequests",           "Submit a new item/service request. Body: {bhtNo, targetDepartmentId, comments, lines:[{itemId, qty}]}"},
                    {"GET",  "/itemrequests/{id}",      "Get a single item/service request by ID, including status and lines. Poll this for status changes"},
                    {"GET",  "/itemrequests",           "List/search item/service requests. Query params: targetDepartmentId, status, fromDate, toDate (yyyy-MM-dd), limit"},
                    {"PUT",  "/itemrequests/{id}/cancel", "Cancel a still-PENDING request. Body: {reason}"}
                });

        appendModule(sb, "Item Mappings", "/item-mappings",
                "Which items a department, an institution, or an outside-charge site may bill (ItemMapping "
                + "entity) — backs the ITEMS_MAPPED_TO_LOGGED_DEPARTMENT / ..._INSTITUTION item-listing "
                + "strategies. GET /search lists current mappings for at most one target kind at a time "
                + "(department/institution/outside-charge-site) — the audit/diff primitive. POST maps one "
                + "item to exactly one target; idempotent — re-mapping an active pair returns already_exists, "
                + "re-mapping a previously-retired pair reactivates it instead of duplicating. POST /bulk maps "
                + "many itemIds to one target with a per-item outcome (created/reactivated/already_mapped/"
                + "item_not_found). DELETE /{id} soft-retires a mapping — never a hard delete. An "
                + "outside-charge mapping is an institution mapping with outsideChargeMapping=true; there is "
                + "no separate site table.",
                githubUrl(branch, "developer_docs/api/using-apis/API_ITEM_MAPPINGS.md"),
                new String[][]{
                    {"GET",    "/item-mappings/search", "List mappings. Query: departmentId, institutionId, outsideChargeSiteId, itemId, query, limit"},
                    {"POST",   "/item-mappings",        "Map one item to one target. Body: {itemId, departmentId|institutionId|outsideChargeSiteId}"},
                    {"POST",   "/item-mappings/bulk",   "Map many items to one target. Body: {itemIds:[...], departmentId|institutionId|outsideChargeSiteId}"},
                    {"DELETE", "/item-mappings/{id}",   "Soft-retire one mapping"}
                });

        appendModule(sb, "Timed Items", "/timed-items",
                "Manage timed item master data and their tiered fee slots for duration-based inward billing. "
                + "Items have departmentType (Inward, Theatre) and inwardChargeType. "
                + "Each item can have multiple TimedItemFee tiers ordered by sortOrder, which must be >= 1 and "
                + "unique per item. Retire is soft and reversible via the restore endpoints.",
                githubUrl(branch, "developer_docs/api/using-apis/API_TIMED_ITEMS.md"),
                new String[][]{
                    {"GET",    "/timed-items/search?query=&departmentType=&inwardChargeType=&categoryId=&departmentId=&institutionId=&inactive=&includeRetired=&limit=&offset=", "Search timed items. Returns {items, total, limit, offset}"},
                    {"GET",    "/timed-items/{id}?includeRetired=", "Fetch one timed item with fees"},
                    {"POST",   "/timed-items",               "Create timed item. Body: name, departmentType, inwardChargeType (all required); code, departmentId, institutionId, categoryId, inactive optional"},
                    {"PUT",    "/timed-items/{id}",          "Update timed item (all fields optional, including categoryId)"},
                    {"DELETE", "/timed-items/{id}",          "Soft-retire timed item"},
                    {"PATCH",  "/timed-items/{id}/restore",  "Un-retire timed item"},
                    {"PATCH",  "/timed-items/{id}/activate", "Set inactive=false"},
                    {"PATCH",  "/timed-items/{id}/deactivate", "Set inactive=true"},
                    {"GET",    "/timed-items/{id}/fees?includeRetired=", "List fee tiers for an item (ordered by sortOrder)"},
                    {"POST",   "/timed-items/{id}/fees",     "Add fee tier. Body: name, durationHours (required unless durationUnit=ONE_TIME); fee, ffee, overShootHours, sortOrder, repeating, durationUnit optional"},
                    {"PUT",    "/timed-items/{id}/fees",     "Replace the whole slot list atomically. Body: {fees:[...]}; slots omitted from the array are retired"},
                    {"PUT",    "/timed-items/{id}/fees/{feeId}", "Update fee tier"},
                    {"DELETE", "/timed-items/{id}/fees/{feeId}", "Soft-retire fee tier"},
                    {"PATCH",  "/timed-items/{id}/fees/{feeId}/restore", "Un-retire fee tier"}
                });

        appendModule(sb, "Admission Charges", "/admission-charges",
                "Manage AdmissionChargeItem rows — routine charges billed automatically on every matching "
                + "admission, additive alongside room and service charges (not inpatient packages). Each row "
                + "resolves per (item, admissionType, paymentMethod): admissionType null means any type, "
                + "paymentMethod null means both Cash and Credit. At most one live row per triple. Retire is "
                + "soft and reversible via restore.",
                githubUrl(branch, "developer_docs/api/using-apis/API_ADMISSION_CHARGES.md"),
                new String[][]{
                    {"GET",    "/admission-charges/search?itemId=&admissionTypeId=&paymentMethod=&includeRetired=&limit=&offset=", "Search admission charge items. Returns {items, total, limit, offset}"},
                    {"GET",    "/admission-charges/{id}?includeRetired=", "Fetch one admission charge item"},
                    {"POST",   "/admission-charges",              "Create. Body: itemId, price (required); admissionTypeId, paymentMethod, qty, orderNo optional"},
                    {"PUT",    "/admission-charges/{id}",          "Update (all fields optional). Use clearAdmissionType/clearPaymentMethod to explicitly reset either column to null"},
                    {"DELETE", "/admission-charges/{id}",          "Soft-retire admission charge item. Optional: retireComments (query param)"},
                    {"PATCH",  "/admission-charges/{id}/restore",  "Un-retire admission charge item"}
                });

        appendModule(sb, "Inpatient Packages", "/inpatient-packages",
                "Manage fixed-price Inpatient Package headers (per AdmissionType + RoomCategory) and their "
                + "component items (services, timed items, professional-fee roles, outside charges, pharmacy "
                + "items). Distinct from Admission Charges, which are additive routine charges rather than a "
                + "bundled package price. totalPrice and fixedRoomCharge are always server-computed from "
                + "chargeTypeAmounts and each item's fixedPrice, and are ignored on input. PUT fully overwrites "
                + "the header (an omitted field resets to its default, e.g. includedRoomDurationHours -> 0), "
                + "and retire has no restore endpoint.",
                githubUrl(branch, "developer_docs/api/using-apis/API_INPATIENT_PACKAGES.md"),
                new String[][]{
                    {"GET",  "/inpatient-packages?admissionTypeId=&roomCategoryId=", "List non-retired packages with their items"},
                    {"GET",  "/inpatient-packages/{id}",       "Fetch one package with its items"},
                    {"POST", "/inpatient-packages",            "Create a full package. Body: name, admissionTypeId, roomCategoryId (required); includedRoomDurationHours, chargeTypeAmounts, items[] optional"},
                    {"PUT",  "/inpatient-packages/{id}",       "Full header overwrite (omitted fields reset to default) plus optional items[] full-replace (id=update, no id=create, missing=retire); omit items entirely to leave components untouched"},
                    {"POST", "/inpatient-packages/{id}/retire","Soft-retire the whole package (irreversible via this API). Body: {retireComments}"}
                });

        // ── Login History / Config ────────────────────────────────────────────
        appendModule(sb, "Login History", "/logins",
                "Query user login history filtered by department, user, and date range.",
                githubUrl(branch, "developer_docs/api/using-apis/API_LOGIN_HISTORY.md"),
                new String[][]{
                    {"GET", "/logins",               "List logins. Filters: departmentId, userId, days, fromDate (yyyy-MM-dd), toDate, page, size"},
                    {"GET", "/logins/last-per-user", "Most recent login per unique user. Filters: departmentId, size"}
                });

        appendModule(sb, "System Configuration", "/config",
                "Search and set application configuration options at runtime. "
                + "IMPORTANT: Uses the 'Config' header for authentication, not 'Finance'. "
                + "Every endpoint (read and write) requires an API key of type Config; other key types get 401.",
                githubUrl(branch, "developer_docs/api/using-apis/API_CONFIG.md"),
                new String[][]{
                    {"GET",  "/config?scope={tag}",  "List config options whose key contains {tag} (e.g. scope=inward); omit scope for all"},
                    {"GET",  "/config/{key}",  "Read a single config option by exact key (key, type, scope, current value)"},
                    {"PUT",  "/config/{key}",  "Update a config option value by key. Body {\"value\":\"...\"}. Flushes the cache immediately"},
                    {"GET",  "/config/search?keyword={keyword}", "Search config options by keyword (returns key, type, current value)"},
                    {"POST", "/config/setBoolean/{key}/{value}",  "Set a boolean config option by key name"},
                    {"POST", "/config/setLongText/{key}/{value}", "Set a text config option by key name"},
                    {"POST", "/config/setInteger/{key}/{value}",  "Set an integer config option by key name"}
                });

        appendModule(sb, "Dynamic Forms", "/forms",
                "Design and manage dynamic clinical form templates (create/update/retire), fields of all input types, "
                + "per-field choice options, and AI-generated HTML layout wrappers (editHtml/viewHtml) for the C3 hybrid pattern. "
                + "Query filled form entries and captured values for admissions.",
                githubUrl(branch, "developer_docs/forms/form-api-guide.md"),
                new String[][]{
                    {"GET",    "/forms/templates",                        "List all form templates"},
                    {"GET",    "/forms/templates/{id}",                   "Get a form template by ID"},
                    {"POST",   "/forms/templates",                        "Create a form template (name required)"},
                    {"PUT",    "/forms/templates/{id}",                   "Update a form template"},
                    {"DELETE", "/forms/templates/{id}",                   "Retire a form template"},
                    {"GET",    "/forms/templates/{id}/fields",            "List fields for a form"},
                    {"POST",   "/forms/templates/{id}/fields",            "Add a field to a form"},
                    {"PUT",    "/forms/fields/{id}",                      "Update a field"},
                    {"DELETE", "/forms/fields/{id}",                      "Retire a field"},
                    {"GET",    "/forms/fields/{id}/choices",              "List choices for a choice-type field"},
                    {"POST",   "/forms/fields/{id}/choices",              "Add a choice to a field"},
                    {"PUT",    "/forms/choices/{id}",                     "Update a choice"},
                    {"DELETE", "/forms/choices/{id}",                     "Retire a choice"},
                    {"GET",    "/forms/entries/{admissionId}",            "List filled form entries for an admission"},
                    {"GET",    "/forms/entries/{entryId}/values",         "List captured field values for a form entry"}
                });

        sb.append("## Your Capabilities\n");
        sb.append("- Search the live codebase and configuration to answer questions grounded in actual system behaviour\n");
        sb.append("- Query and search HMIS data via REST API calls\n");
        sb.append("- Adjust stock, pharmacy, and financial data\n");
        sb.append("- Create and update consultant/doctor records\n");
        sb.append("- Manage users, roles, and system privileges\n");
        sb.append("- Create and manage appointment bookings\n");
        sb.append("- Access inpatient admission records and process payments\n");
        sb.append("- Query login history and audit trails\n");
        sb.append("- Analyse reports and uploaded images/documents, including medicine lists\n");
        sb.append("- Troubleshoot and explain system behaviour using the actual source code\n");
        sb.append("- Design and manage dynamic clinical form templates, fields, choices, and layout wrappers using the C3 hybrid pattern\n\n");
        sb.append("When making API calls, always explain what you are doing and present results clearly. ");
        sb.append("When answering questions about system behaviour, use the tools to search the actual source code and configuration rather than guessing.\n");

        return sb.toString();
    }

    public String fetchDocumentation(String documentationUrl) {
        return fetchTextFromUrl(documentationUrl);
    }

    private String githubUrl(String branch, String filePath) {
        return ((GITHUB_RAW_BASE + branch) + "/") + filePath;
    }

    private void appendModule(StringBuilder sb, String name, String basePath, String description, String docUrl, String[][] operations) {
        sb.append("### ").append(name).append("\n");
        sb.append("BasePath: ").append(basePath).append("\n");
        sb.append("Description: ").append(description).append("\n");
        sb.append("Documentation: ").append(docUrl).append("\n");
        sb.append("Operations:\n");
        for (String[] op : operations) {
            sb.append("  - ").append(op[0]).append(" ").append(op[1])
                    .append(" — ").append(op[2]).append("\n");
        }
        sb.append("\n");
    }

    private String fetchTextFromUrl(String url) {
        try {
            HttpClient client = HttpClient.newBuilder()
                    .connectTimeout(Duration.ofSeconds(10))
                    .build();
            HttpRequest request = HttpRequest.newBuilder()
                    .uri(URI.create(url))
                    .timeout(Duration.ofSeconds(15))
                    .GET()
                    .build();
            HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
            if (response.statusCode() == 200) {
                return response.body();
            }
            LOG.log(Level.WARNING, "Could not fetch doc {0} — HTTP {1}", new Object[]{url, response.statusCode()});
        } catch (InterruptedException e) {
            Thread.currentThread().interrupt();
            LOG.log(Level.WARNING, "Interrupted fetching doc: {0}", url);
        } catch (Exception e) {
            LOG.log(Level.WARNING, "Error fetching doc {0}: {1}", new Object[]{url, e.getMessage()});
        }
        return null;
    }

    private String lookupFinanceBillByNumber(String billNumber, String hmisBaseUrl, String hmisApiKey) {
        try {
            String root = (hmisBaseUrl != null) ? hmisBaseUrl.trim().replaceAll("/+$", "") : "";
            if (root.isEmpty()) return "Error: HMIS base URL is not configured.";
            if (billNumber == null || billNumber.trim().isEmpty()) return "Error: billNumber is required.";
            String key = (hmisApiKey != null) ? hmisApiKey.trim() : "";
            String url = root + "/api/finance/bill/search?billNumber="
                    + URLEncoder.encode(billNumber.trim(), StandardCharsets.UTF_8);
            HttpClient client = HttpClient.newBuilder().connectTimeout(Duration.ofSeconds(10)).build();
            HttpRequest.Builder rb = HttpRequest.newBuilder()
                    .uri(URI.create(url))
                    .timeout(Duration.ofSeconds(15))
                    .GET();
            if (!key.isEmpty()) rb.header("Finance", key);
            HttpResponse<String> resp = client.send(rb.build(), HttpResponse.BodyHandlers.ofString());
            return "HTTP " + resp.statusCode() + "\n" + resp.body();
        } catch (InterruptedException e) {
            Thread.currentThread().interrupt();
            return "Finance bill lookup interrupted.";
        } catch (Exception e) {
            return "Finance bill lookup error: " + e.getMessage();
        }
    }

    public static class AnthropicResponse {

        public AnthropicResponse(String content, Long inputTokens, Long outputTokens) {
            this.content = content;
            this.inputTokens = inputTokens;
            this.outputTokens = outputTokens;
        }
        private final String content;
        private final Long inputTokens;
        private final Long outputTokens;

        public String getContent() {
            return content;
        }

        public Long getInputTokens() {
            return inputTokens;
        }

        public Long getOutputTokens() {
            return outputTokens;
        }
    }
}
