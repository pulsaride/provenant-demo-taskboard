package com.divudi.adapters.out.legacy.ws.lims;

import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Component;

import com.divudi.bean.common.BillBeanController;
import com.divudi.bean.common.ItemController;
import com.divudi.adapters.out.legacy.bean.pharmacy.StockController;
import com.divudi.domain.core.data.BillType;
import com.divudi.core.data.BillTypeAtomic;
import com.divudi.core.data.InvestigationItemType;
import com.divudi.domain.core.data.LoginRequest;
import com.divudi.core.entity.Bill;
import com.divudi.core.entity.BillItem;
import com.divudi.core.entity.Item;
import com.divudi.core.entity.Patient;
import com.divudi.core.entity.Person;
import com.divudi.core.entity.WebUser;
import com.divudi.core.entity.lab.Investigation;
import com.divudi.core.entity.lab.InvestigationItem;
import com.divudi.core.entity.lab.PatientInvestigation;
import com.divudi.core.entity.lab.PatientSample;
import com.divudi.core.entity.lab.PatientSampleComponant;
import com.divudi.core.entity.pharmacy.Stock;
import com.divudi.adapters.out.legacy.core.facade.BillFacade;
import com.divudi.adapters.out.legacy.core.facade.BillItemFacade;
import com.divudi.adapters.out.legacy.core.facade.InvestigationItemFacade;
import com.divudi.adapters.out.legacy.core.facade.ItemFacade;
import com.divudi.adapters.out.legacy.core.facade.PatientInvestigationFacade;
import com.divudi.adapters.out.legacy.core.facade.PatientSampleComponantFacade;
import com.divudi.adapters.out.legacy.core.facade.PatientSampleFacade;
import com.divudi.adapters.out.legacy.core.facade.WebUserFacade;
import com.divudi.adapters.out.legacy.core.util.CommonFunctions;
import com.divudi.adapters.out.legacy.service.ApiUserAuthenticationService;
import jakarta.inject.Inject;
import jakarta.ws.rs.Consumes;
import jakarta.ws.rs.GET;
import jakarta.ws.rs.POST;
import jakarta.ws.rs.Path;
import jakarta.ws.rs.PathParam;
import jakarta.ws.rs.Produces;
import jakarta.ws.rs.core.MediaType;
import jakarta.ws.rs.core.Response;
import java.io.IOException;
import java.text.DecimalFormat;
import java.util.ArrayList;
import java.util.Date;
import java.util.HashMap;
import java.util.HashSet;
import java.util.List;
import java.util.Map;
import java.util.Set;
import org.hl7.fhir.r5.formats.IParser;
import org.hl7.fhir.r5.formats.JsonParser;
import org.hl7.fhir.r5.model.CodeableConcept;
import org.hl7.fhir.r5.model.OperationOutcome;
import org.hl7.fhir.r5.model.Resource;
import org.json.JSONArray;
import org.json.JSONObject;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;

// TODO(constructor_injection: ctor_injection_dependency_cycle)
@Path(value = "lims")
@Component
@Scope("request")
public class Lims {

    public Lims() {
    }

    @Autowired
    @Lazy
    InvestigationItemFacade investigationItemFacade;

    @Autowired
    @Lazy
    PatientSampleComponantFacade patientSampleComponantFacade;

    @Autowired
    @Lazy
    PatientSampleFacade patientSampleFacade;

    @Autowired
    @Lazy
    PatientInvestigationFacade patientInvestigationFacade;

    @Autowired
    @Lazy
    private BillFacade billFacade;

    @Autowired
    @Lazy
    BillItemFacade billItemFacade;

    @Autowired
    @Lazy
    WebUserFacade webUserFacade;

    @Autowired
    @Lazy
    private ApiUserAuthenticationService apiUserAuthenticationService;

    @Autowired
    @Lazy
    ItemFacade itemFacade;

    @Inject
    ItemController itemController;

    @Inject
    BillBeanController billBeanController;

    @Inject
    StockController stockController;

    public String fhirToJson(Resource resource) {
        try {
            JsonParser parser = new JsonParser();
            parser.setOutputStyle(IParser.OutputStyle.PRETTY);
            return parser.composeString(resource);
        } catch (IOException e) {
            throw new IllegalStateException("Could not encode FHIR resource", e);
        }
    }

    public OperationOutcome createOperationOutcomeForSuccess(String details) {
        OperationOutcome outcome = new OperationOutcome();
        outcome.addIssue().setSeverity(OperationOutcome.IssueSeverity.INFORMATION).setCode(OperationOutcome.IssueType.INFORMATIONAL).setDetails(new CodeableConcept().setText(details));
        return outcome;
    }

    public OperationOutcome createOperationOutcomeForFailure(String details) {
        OperationOutcome outcome = new OperationOutcome();
        outcome.addIssue().setSeverity(OperationOutcome.IssueSeverity.ERROR).setCode(OperationOutcome.IssueType.SECURITY).setDetails(new CodeableConcept().setText(details));
        return outcome;
    }

    @POST
    @Consumes(value = MediaType.APPLICATION_JSON)
    @Path(value = "/login/mw")
    @Produces(value = MediaType.APPLICATION_JSON)
    public Response login(LoginRequest request) {
        String username = request.getUsername();
        String password = request.getPassword();

        // Validate the username and password, such as checking them against a database or LDAP directory
        WebUser requestSendingUser = findRequestSendingUser(username, password);

        if (requestSendingUser != null) {
            // Return a 200 OK response indicating success
            return Response.ok()
                    .entity(fhirToJson(createOperationOutcomeForSuccess("Logged Successfully")))
                    .type(MediaType.APPLICATION_JSON)
                    .build();
        } else {
            // Return an OperationOutcome resource indicating failure
            OperationOutcome outcome = createOperationOutcomeForFailure("Invalid username or password");
            return Response.status(Response.Status.UNAUTHORIZED)
                    .entity(fhirToJson(outcome))
                    .type(MediaType.APPLICATION_JSON)
                    .build();
        }
    }

    @GET
    @Path(value = "/samples/login/{username}/{password}")
    @Produces(value = "application/json")
    public String login(@PathParam(value = "username") String username, @PathParam(value = "password") String password) {
        boolean failed = false;
        JSONArray array = new JSONArray();
        JSONObject jSONObjectOut = new JSONObject();
        String errMsg = "";
        WebUser requestSendingUser = findRequestSendingUser(username, password);
        if (requestSendingUser == null) {
            errMsg += "Username / password mismatch.";
            failed = true;
        }
        if (failed) {
            JSONObject jSONObject = new JSONObject();
            jSONObject.put("result", "error");
            jSONObject.put("error", true);
            jSONObject.put("errorMessage", errMsg);
            jSONObject.put("errorCode", 1);
            return jSONObject.toString();
        } else {
            JSONObject jSONObject = new JSONObject();
            jSONObject.put("result", "success");
            jSONObject.put("error", false);
            jSONObject.put("successMessage", "Successfully Logged.");
            jSONObject.put("successCode", -1);
            return jSONObject.toString();
        }
    }

    @GET
    @Path(value = "/samples/{billId}/{username}/{password}")
    @Produces(value = "application/json")
    public String generateSamplesFromBill(@PathParam(value = "billId") String billId, @PathParam(value = "username") String username, @PathParam(value = "password") String password) {
        return processSamplesFromBill(billId, username, password);
    }

    @GET
    @Path(value = "/opticianPoBillBarcodes/{billid}/{username}/{password}")
    @Produces(value = "application/json")
    public String opticianPoBillBarcodes(@PathParam(value = "billid") String billId, @PathParam(value = "username") String username, @PathParam(value = "password") String password) {
        return processItemBarcodesFromBillID(billId, username, password);
    }

    // TODO(body: retention_calls_stubbed_member:constructPatientSampleJson)
    @GET
    @Path(value = "/samples1/{billId}/{username}/{password}")
    @Produces(value = "application/json")
    public String generateSamplesFromBill1(@PathParam(value = "billId") String billId, @PathParam(value = "username") String username, @PathParam(value = "password") String password) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for generateSamplesFromBill1 — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:constructPatientSampleJson)
    public String processSamplesFromBill(String billId, WebUser requestSendingUser) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for processSamplesFromBill — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:constructItemBarcodeJson)
    public String processBarcodeFromBill(String barcode, WebUser requestSendingUser) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for processBarcodeFromBill — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:constructItemBarcodeJson)
    public String processBarcodeFromStock(String barcode, WebUser requestSendingUser) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for processBarcodeFromStock — see lower::lir's module docs");
    }

    public String processSamplesFromBill(String billId, String username, String password) {
        String validationError = validateInput(billId, username, password);
        if (validationError != null) {
            return constructErrorJson(1, validationError, billId);
        }
        WebUser requestSendingUser = findRequestSendingUser(username, password);
        if (requestSendingUser == null) {
            return constructErrorJson(1, "Username / password mismatch.", billId);
        }
        return processSamplesFromBill(billId, requestSendingUser);
    }

    public String processItemBarcodesFromBillID(String billId, String username, String password) {
        String validationError = validateItemBarcodeInput(billId, username, password);
        if (validationError != null) {
            return constructErrorJson(1, validationError, billId);
        }
        WebUser requestSendingUser = findRequestSendingUser(username, password);
        if (requestSendingUser == null) {
            return constructErrorJson(1, "Username / password mismatch.", billId);
        }
        return processBarcodeFromStock(billId, requestSendingUser);
    }

    public String generateSamplesForInternalUse(String billId, WebUser user) {
        return processSamplesFromBill(billId, user);
    }

    private String validateInput(String billId, String username, String password) {
        if ((billId == null) || billId.trim().equals("")) {
            return "Bill Number not entered";
        }
        if ((username == null) || username.trim().equals("")) {
            return "Username not entered";
        }
        if ((password == null) || password.trim().equals("")) {
            return "Password not entered";
        }
        return null;
    }

    private String validateItemBarcodeInput(String barcode, String username, String password) {
        if ((barcode == null) || barcode.trim().equals("")) {
            return "Barcode not entered";
        }
        if ((username == null) || username.trim().equals("")) {
            return "Username not entered";
        }
        if ((password == null) || password.trim().equals("")) {
            return "Password not entered";
        }
        return null;
    }

    private String constructErrorJson(int errorCode, String errorMessage, String billId) {
        JSONObject jSONObject = new JSONObject();
        jSONObject.put("error", true);
        jSONObject.put("errorMessage", errorMessage);
        jSONObject.put("errorCode", errorCode);
        jSONObject.put("ErrorBillId", billId);
        return jSONObject.toString();
    }

    // TODO(body: retention_calls_stubbed_member:formatDate)
    private JSONObject constructPatientSampleJson(PatientSample ps) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for constructPatientSampleJson — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:formatDate)
    private JSONObject constructPatientSampleJson(Bill bill) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for constructPatientSampleJson — see lower::lir's module docs");
    }

    // TODO(body: retention_calls_stubbed_member:formatDate)
    private JSONObject constructItemBarcodeJson(Bill bill) {
        throw new com.divudi.domain.provenant.engine.EngineStubException("body not extracted for constructItemBarcodeJson — see lower::lir's module docs");
    }

    private JSONArray constructUnitBarcodesJson(BillItem bi, Long startBarcode, Long endBarcode) {
        JSONArray jsonArray = new JSONArray();

        if (bi == null || startBarcode == null || endBarcode == null || startBarcode > endBarcode) {
            return jsonArray;  // Return an empty array if input is invalid
        }

        DecimalFormat rateFormatter = new DecimalFormat("#,##0.00");
        String formattedRate = "";
        try {
            Double rate = bi.getPharmaceuticalBillItem().getRetailRate();
            if (rate != null) {
                formattedRate = rateFormatter.format(rate);
            }
        } catch (Exception e) {
        }

        Long barcode = startBarcode;
        try {
            while (barcode <= endBarcode) {
                JSONObject jsonObject = new JSONObject();
                jsonObject.put("itemName", bi.getItem().getName() != null ? bi.getItem().getName() : "");
                jsonObject.put("itemCode", bi.getItem().getCode() != null ? bi.getItem().getCode() : "");
                jsonObject.put("rate", formattedRate);
                jsonObject.put("barcode", barcode);
                jsonArray.put(jsonObject);
                barcode++;
            }
        } catch (Exception e) {
        }

        return jsonArray;
    }

    public Long createBarcode(String prefix, Long number) {
        String formattedNumber = String.format("%06d", number);
        String combinedString = prefix + formattedNumber;
        Long barcode = Long.parseLong(combinedString);
        return barcode;
    }

    private JSONArray constructUnitBarcodesJson(Stock stock) {
        String initialPartOfBarcode = stock.getItemBatch().getItem().getBarcode();
        Long startLongSecondPart = stock.getItemBatch().getItem().getLastBarcode() + 1;
        Double qty = stock.getStock();
        Long endLongSecondPart = stock.getItemBatch().getItem().getLastBarcode() + Math.round(qty);
        Long startFullBarcode = createBarcode(initialPartOfBarcode, startLongSecondPart);
        Long endFullBarcode = createBarcode(initialPartOfBarcode, endLongSecondPart);
        stock.setStartBarcode(startFullBarcode);
        stock.setEndBarcode(endFullBarcode);
        stock.getItemBatch().getItem().setLastBarcode(endLongSecondPart);
        itemController.saveSelected(stock.getItemBatch().getItem());
        stockController.saveSilantly(stock);

        JSONArray jsonArray = new JSONArray();

        DecimalFormat rateFormatter = new DecimalFormat("#,##0.00");
        String formattedRate = "";
        try {
            Double rate = stock.getItemBatch().getRetailsaleRate();
            if (rate != null) {
                formattedRate = rateFormatter.format(rate);
            }
        } catch (Exception e) {
        }

        Long barcode = stock.getStartBarcode();
        Long endBarcode = stock.getEndBarcode();
        try {
            while (barcode <= endBarcode) {
                JSONObject jsonObject = new JSONObject();
                jsonObject.put("itemName", stock.getItemBatch().getItem().getName() != null ? stock.getItemBatch().getItem().getName() : "");
                jsonObject.put("itemCode", stock.getItemBatch().getItem().getCode() != null ? stock.getItemBatch().getItem().getCode() : "");
                jsonObject.put("rate", formattedRate);
                jsonObject.put("barcode", barcode);
                jsonArray.put(jsonObject);
                barcode++;
            }
        } catch (Exception e) {
        }

        return jsonArray;
    }

    private JSONObject constructBatchBarcodeJson(Stock stock) {
        if (stock == null || stock.getStartBarcode() == null) {
            return null;  // Return an empty array if input is invalid
        }
        JSONObject jsonObject = new JSONObject();
        jsonObject.put("itemName", stock.getItemBatch().getItem().getName() != null ? stock.getItemBatch().getItem().getName() : "");
        jsonObject.put("itemCode", stock.getItemBatch().getItem().getCode() != null ? stock.getItemBatch().getItem().getCode() : "");
        jsonObject.put("barcode", stock.getStartBarcode());
        return jsonObject;
    }

    private JSONObject constructItemBarcodeJson(Item item) {
        if (item == null) {
            return null;  // Return an empty array if input is invalid
        }
        JSONObject jsonObject = new JSONObject();
        jsonObject.put("itemName", item.getName() != null ? item.getName() : "");
        jsonObject.put("itemCode", item.getCode() != null ? item.getCode() : "");
        jsonObject.put("barcode", item.getBarcode());
        return jsonObject;
    }

    private List<BillItem> findBillItems(Bill b) {
        List<BillItem> bits;
        String j = (("Select bi " + " from BillItem bi ") + " where bi.retired=:ret ") + " and bi.bill=:b";
        Map m = new HashMap();
        m.put("ret", false);
        m.put("b", b);
        return billItemFacade.findByJpql(j, m);
    }

    @GET
    @Path(value = "/middleware/{machine}/{message}/{username}/{password}")
    @Produces(value = "application/json")
    public String requestLimsResponseForAnalyzer(@PathParam(value = "machine") String machine, @PathParam(value = "message") String message, @PathParam(value = "username") String username, @PathParam(value = "password") String password) {
        //// // System.out.println("password = " + password);
        //// // System.out.println("username = " + username);
        boolean failed = false;
        JSONArray array = new JSONArray();
        JSONObject jSONObjectOut = new JSONObject();
        String errMsg = "";
        if (machine == null || machine.trim().equals("")) {
            failed = true;
            errMsg += "Machine not entered";
        }
        if (message == null || message.trim().equals("")) {
            failed = true;
            errMsg += "No Message";
        }

        WebUser requestSendingUser = findRequestSendingUser(username, password);
        if (requestSendingUser == null) {
            errMsg += "Username / password mismatch.";
            failed = true;
        }

        if (failed) {
            JSONObject jSONObject = new JSONObject();
            jSONObject.put("result", "error");
            jSONObject.put("error", true);
            jSONObject.put("errorMessage", errMsg);
            jSONObject.put("errorCode", 1);
            return jSONObject.toString();
        }

        if (!failed) {
            JSONObject jSONObject = new JSONObject();
            jSONObject.put("result", "success");
            jSONObject.put("error", false);
            jSONObject.put("successMessage", errMsg);
            jSONObject.put("successCode", 1);
            return jSONObject.toString();
        }

        return null;
    }

    public List<Item> testComponantsForPatientSample(PatientSample ps) {
        if (ps == null) {
            return new ArrayList<>();
        }
        List<Item> ts = new ArrayList<>();
        Map m = new HashMap();
        String j = (("select ps.investigationComponant " + " from PatientSampleComponant ps ") + " where ps.patientSample=:pts ") + " group by ps.investigationComponant";
        m = new HashMap();
        m.put("pts", ps);
        ts = itemFacade.findByJpql(j, m);
        return ts;
    }

    public List<PatientSample> prepareSampleCollectionByBillsForRequestss(List<Bill> bills, WebUser wu) {
        String j = "";
        Map m;
        Map<Long, PatientSample> rPatientSamplesMap = new HashMap<>();

        if (bills == null) {
            return null;
        }

        for (Bill b : bills) {
            m = new HashMap();
            m.put("can", false);
            m.put("bill", b);
            j = "Select pi from PatientInvestigation pi "
                    + " where pi.cancelled=:can "
                    + " and pi.billItem.bill=:bill";
            List<PatientInvestigation> pis = patientInvestigationFacade.findByJpql(j, m);

            if (pis == null) {
                return null;
            }

            for (PatientInvestigation ptix : pis) {
                Investigation ix = null;

                ix = ptix.getInvestigation();

                if (ix.getReportedAs() != null) {
                    if (ix.getReportedAs() instanceof Investigation) {
                        ix = (Investigation) ix.getReportedAs();
                    }
                }

                if (ix == null) {
                    continue;
                }

                ptix.setCollected(true);
                ptix.setSampleCollecter(wu);
                ptix.setSampleDepartment(wu.getDepartment());
                ptix.setSampleInstitution(wu.getInstitution());
                ptix.setSampledAt(new Date());
                patientInvestigationFacade.edit(ptix);

                List<InvestigationItem> ixis = getItems(ix);

                if (ixis == null) {
                    continue;
                }

                for (InvestigationItem ixi : ixis) {

                    if (ixi.getIxItemType() == InvestigationItemType.Value) {

                        if (ixi.getTube() == null) {
                            if (ixi.getItem() != null) {
                                if (ixi.getItem() instanceof Investigation) {
                                    Investigation tix = (Investigation) ixi.getItem();
                                    ixi.setTube(tix.getInvestigationTube());
                                }
                            }
                        }
                        if (ixi.getTube() == null) {
                            continue;
                        }
//                        if (ixi.getSample() == null) {
//                            continue;
//                        }

                        j = "select ps from PatientSample ps "
                                + " where ps.tube=:tube "
                                //                                + " and ps.sample=:sample "
                                //                                + " and ps.machine=:machine "
                                + " and ps.patient=:pt "
                                + " and ps.bill=:bill ";
//                                + " and ps.collected=:ca
                        m = new HashMap();
                        m.put("tube", ixi.getTube());

//                        m.put("sample", ixi.getSample());
//                        m.put("machine", ixi.getMachine());
                        m.put("pt", b.getPatient());

                        m.put("bill", b);
//                        m.put("ca", false);
                        if (ix.isHasMoreThanOneComponant()) {
                            j += " and ps.investigationComponant=:sc ";
                            m.put("sc", ixi.getSampleComponent());
                        }

                        PatientSample pts = patientSampleFacade.findFirstByJpql(j, m);
                        if (pts == null) {
                            pts = new PatientSample();

                            pts.setTube(ixi.getTube());
                            pts.setSample(ixi.getSample());
                            if (ix.isHasMoreThanOneComponant()) {
                                pts.setInvestigationComponant(ixi.getSampleComponent());
                            }
                            pts.setMachine(ixi.getMachine());
                            pts.setPatient(b.getPatient());
                            pts.setBill(b);

                            pts.setSampleCollectedDepartment(wu.getDepartment());
                            pts.setSampleCollectedInstitution(wu.getInstitution());
                            pts.setSampleCollecter(wu);
                            pts.setSampleCollectedAt(new Date());
                            pts.setCreatedAt(new Date());
                            pts.setCreater(wu);
                            pts.setSampleCollected(false);
                            pts.setReadyTosentToAnalyzer(false);
                            pts.setSentToAnalyzer(false);
                            patientSampleFacade.create(pts);
                        }
                        rPatientSamplesMap.put(pts.getId(), pts);

                        PatientSampleComponant ptsc;
                        j = "select ps from PatientSampleComponant ps "
                                + " where ps.patientSample=:pts "
                                + " and ps.bill=:bill "
                                + " and ps.patient=:pt "
                                + " and ps.patientInvestigation=:ptix "
                                + " and ps.investigationComponant=:ixc";
                        m = new HashMap();
                        m.put("pts", pts);
                        m.put("bill", b);
                        m.put("pt", b.getPatient());
                        m.put("ptix", ptix);
                        m.put("ixc", ixi.getSampleComponent());
                        m.put("pts", pts);

                        m.put("bill", b);

                        m.put("pt", b.getPatient());

                        m.put("ptix", ptix);

                        m.put("ixc", ixi.getSampleComponent());

                        ptsc = patientSampleComponantFacade.findFirstByJpql(j, m);

                        if (ptsc == null) {
                            ptsc = new PatientSampleComponant();
                            ptsc.setPatientSample(pts);
                            ptsc.setBill(b);
                            ptsc.setPatient(b.getPatient());
                            ptsc.setPatientInvestigation(ptix);
                            ptsc.setInvestigationComponant(ixi.getSampleComponent());
                            ptsc.setCreatedAt(new Date());
                            ptsc.setCreater(wu);
                            patientSampleComponantFacade.create(ptsc);
                        }
                    }
                }
            }

        }

        List<PatientSample> rPatientSamples = new ArrayList<>(rPatientSamplesMap.values());
        return rPatientSamples;
    }

    public List<PatientSample> prepareSampleCollectionByBillsForRequestss(List<Bill> bills, WebUser wu, boolean old) {
        String j = "";
        Map m;
        Map<Long, PatientSample> rPatientSamplesMap = new HashMap<>();

        if (bills == null) {
            return null;
        }

        for (Bill b : bills) {
            m = new HashMap();
            m.put("can", false);
            m.put("bill", b);
            j = "Select pi from PatientInvestigation pi "
                    + " where pi.cancelled=:can "
                    + " and pi.billItem.bill=:bill";
            List<PatientInvestigation> pis = patientInvestigationFacade.findByJpql(j, m);

            if (pis == null) {
                return null;
            }

            for (PatientInvestigation ptix : pis) {

                Investigation ix = ptix.getInvestigation();

                if (ix.getReportedAs() != null) {
                    if (ix.getReportedAs() instanceof Investigation) {
                        ix = (Investigation) ix.getReportedAs();
                    }
                }

                if (ix == null) {
                    continue;
                }

                ptix.setCollected(true);
                ptix.setSampleCollecter(wu);
                ptix.setSampleDepartment(wu.getDepartment());
                ptix.setSampleInstitution(wu.getInstitution());
                ptix.setSampledAt(new Date());
                patientInvestigationFacade.edit(ptix);

                List<InvestigationItem> ixis = getItems(ix);

                if (ixis == null) {
                    continue;
                }

                for (InvestigationItem ixi : ixis) {

                    if (ixi.getIxItemType() == InvestigationItemType.Value) {

                        if (ixi.getTube() == null) {
                            if (ixi.getItem() != null) {
                                if (ixi.getItem() instanceof Investigation) {
                                    Investigation tix = (Investigation) ixi.getItem();
                                    ixi.setTube(tix.getInvestigationTube());
                                }
                            }
                        }
                        if (ixi.getTube() == null) {
                            continue;
                        }
//                        if (ixi.getSample() == null) {
//                            continue;
//                        }

                        j = "select ps from PatientSample ps "
                                + " where ps.tube=:tube "
                                //                                + " and ps.sample=:sample "
                                //                                + " and ps.machine=:machine "
                                + " and ps.patient=:pt "
                                + " and ps.bill=:bill ";
//                                + " and ps.collected=:ca
                        m = new HashMap();
                        m.put("tube", ixi.getTube());

//                        m.put("sample", ixi.getSample());
//                        m.put("machine", ixi.getMachine());
                        m.put("pt", b.getPatient());

                        m.put("bill", b);
//                        m.put("ca", false);
                        if (ix.isHasMoreThanOneComponant()) {
                            j += " and ps.investigationComponant=:sc ";
                            m.put("sc", ixi.getSampleComponent());
                        }

                        PatientSample pts = patientSampleFacade.findFirstByJpql(j, m);
                        if (pts == null) {
                            pts = new PatientSample();

                            pts.setTube(ixi.getTube());
                            pts.setSample(ixi.getSample());
                            if (ix.isHasMoreThanOneComponant()) {
                                pts.setInvestigationComponant(ixi.getSampleComponent());
                            }
                            pts.setMachine(ixi.getMachine());
                            pts.setPatient(b.getPatient());
                            pts.setBill(b);

                            pts.setSampleCollectedDepartment(wu.getDepartment());
                            pts.setSampleCollectedInstitution(wu.getInstitution());
                            pts.setSampleCollecter(wu);
                            pts.setSampleCollectedAt(new Date());
                            pts.setCreatedAt(new Date());
                            pts.setCreater(wu);
                            pts.setSampleCollected(false);
                            pts.setReadyTosentToAnalyzer(false);
                            pts.setSentToAnalyzer(false);
                            patientSampleFacade.create(pts);
                        }
                        rPatientSamplesMap.put(pts.getId(), pts);

                        PatientSampleComponant ptsc;
                        j = "select ps from PatientSampleComponant ps "
                                + " where ps.patientSample=:pts "
                                + " and ps.bill=:bill "
                                + " and ps.patient=:pt "
                                + " and ps.patientInvestigation=:ptix "
                                + " and ps.investigationComponant=:ixc";
                        m = new HashMap();
                        m.put("pts", pts);
                        m.put("bill", b);
                        m.put("pt", b.getPatient());
                        m.put("ptix", ptix);
                        m.put("ixc", ixi.getSampleComponent());
                        m.put("pts", pts);

                        m.put("bill", b);

                        m.put("pt", b.getPatient());

                        m.put("ptix", ptix);

                        m.put("ixc", ixi.getSampleComponent());

                        ptsc = patientSampleComponantFacade.findFirstByJpql(j, m);

                        if (ptsc == null) {
                            ptsc = new PatientSampleComponant();
                            ptsc.setPatientSample(pts);
                            ptsc.setBill(b);
                            ptsc.setPatient(b.getPatient());
                            ptsc.setPatientInvestigation(ptix);
                            ptsc.setInvestigationComponant(ixi.getSampleComponent());
                            ptsc.setCreatedAt(new Date());
                            ptsc.setCreater(wu);
                            patientSampleComponantFacade.create(ptsc);
                        }
                    }
                }
            }

        }

        List<PatientSample> rPatientSamples = new ArrayList<>(rPatientSamplesMap.values());
        return rPatientSamples;
    }

    public List<InvestigationItem> getItems(Investigation ix) {
        List<InvestigationItem> iis;
        if (ix == null) {
            return new ArrayList<>();
        }
        Investigation temIx = ix;
        if (ix.getReportedAs() != null) {
            if (ix.getReportedAs() instanceof Investigation) {
                temIx = (Investigation) ix.getReportedAs();
            }
        }

        if (ix.getId() != null) {
            String temSql;
            temSql = "SELECT i FROM InvestigationItem i where i.retired<>true and i.item=:item order by i.riTop, i.riLeft";
            Map m = new HashMap();
            m.put("item", temIx);

            iis = investigationItemFacade.findByJpql(temSql, m);
        } else {
            iis = new ArrayList<>();
        }
        return iis;
    }

    public List<Bill> getPatientBillsForId(String strBillId, WebUser wu) {
        Long billId = stringToLong(strBillId);
        List<Bill> temBills;
        if (billId != null) {
            temBills = prepareSampleCollectionByBillId(billId);
        } else {
            temBills = prepareSampleCollectionByBillNumber(strBillId);
        }
        return temBills;
    }

    public List<Bill> prepareSampleCollectionByBillId(Long bill) {
        Bill b = billFacade.find(bill);
        if (b == null) {
            return null;
        }
        List<Bill> bs = new ArrayList<>();
        if (b.getBillTypeAtomic() != null) {
            if ((b.getBillTypeAtomic() == BillTypeAtomic.OPD_BATCH_BILL_WITH_PAYMENT) || (b.getBillTypeAtomic() == BillTypeAtomic.OPD_BATCH_BILL_TO_COLLECT_PAYMENT_AT_CASHIER)) {
                bs.addAll(validBillsOfBatchBill(b));
                return bs;
            } else {
                bs.add(b);
                return bs;
            }
        }
        if (b.getBillType() == BillType.OpdBathcBill) {
            bs.addAll(validBillsOfBatchBill(b));
            return bs;
        } else {
            bs.add(b);
            return bs;
        }
    }

    public List<Bill> prepareSampleCollectionByBillNumber(String insId) {
        String j = "Select b from Bill b where b.insId=:id order by b.id desc";
        Map m = new HashMap();
        m.put("id", insId);
        Bill b = billFacade.findFirstByJpql(j, m);
        if (b == null) {
            return null;
        }
        List<Bill> bs = validBillsOfBatchBill(b.getBackwardReferenceBill());
        if ((bs == null) || bs.isEmpty()) {
            return null;
        }
        return bs;
    }

    public List<Bill> validBillsOfBatchBill(Bill batchBill) {
        String j = (("Select b " + " from Bill b ") + " where b.backwardReferenceBill=:bb ") + " and b.cancelled=false";
        Map m = new HashMap();
        m.put("bb", batchBill);
        List<Bill> tbs = billFacade.findByJpql(j, m);
        return tbs;
    }

    public List<PatientSample> getPatientSamplesForBillId(List<Bill> temBills, WebUser wu) {
        List<PatientSample> pss = prepareSampleCollectionByBillsForRequestss(temBills, wu);
        return pss;
    }

    public WebUser findRequestSendingUser(String temUserName, String temPassword) {
        return apiUserAuthenticationService.authenticateMachine(temUserName, temPassword);
    }

    public Long stringToLong(String input) {
        try {
            return Long.parseLong(input);
        } catch (NumberFormatException e) {
            return null;
        }
    }
}
