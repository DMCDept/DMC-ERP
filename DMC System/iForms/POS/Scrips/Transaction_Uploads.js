jQuery(window).ready(
    function () {
        InitTransaction_Upload();
    }
);

// Init
function InitTransaction_Upload() {
    TransactionUpload_Qry();
}

// Qry (List)
function TransactionUpload_Qry() {
    jQuery('#divMessage').remove();

    var cred = jQuery('#inputhiddenCredential').val();
    if (!cred) return;

    cred = JSON.parse(cred);
    var arr = [cred.h, cred.m, cred.u];

    var argument = [];

    // Data[0] → iID (Empty = Grid Mode)
    argument.push('');

    // Data[1] → Reserved
    argument.push('');

    // Data[2] → Top
    argument.push(jQuery('#inputTop').val() || '100');

    // Data[3] → Where
    var searchVal = jQuery('#inputSearch').val();
    var whereClause = '';
    if (searchVal && searchVal.trim() !== '') {
        var val = searchVal.trim();
        whereClause = "U.iSID LIKE '%" + val + "%'";
    }
    argument.push(whereClause);

    // Data[4] → Reserved
    argument.push('');

    // Data[5] → Order
    argument.push('U.DateTime DESC');

    var data = {
        Credential: arr,
        Data: argument
    };

    var srv = "/iServices/Core/Pos/Transaction_Upload.asmx/POS_Transaction_Upload_Sp_Qry";

    $.ajax({
        type: "POST",
        url: srv,
        data: JSON.stringify(data),
        contentType: "application/json; charset=utf-8",
        dataType: "json",
        success: function (response) {
            ShowTransactionUploads(response.d);
        },
        error: function (response) {
            console.log("TransactionUpload_Qry Error:", response);
        }
    });
}

// Show Grid
function ShowTransactionUploads(result) {
    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;

    jQuery('#tbodyTransactionUpload').html('');

    // Remove HTML Injection Logic - Assumes page-body.html is correct

    jQuery('#divTransactionDetail').hide();
    jQuery('#divTransactionUpload_Grid').show();

    if (cls !== "Success") {
        return;
    }

    if (rows.iData && rows.iData.length > 0) {
        var rownumber = 1;
        var rowdetails = '';

        for (var c = 0; c < rows.iData.length; ++c) {
            var row = rows.iData[c];

            // Map Fields from [POS].[Transactions_UPA_V] (View)
            // User provided mapping:
            // isid, GroupInvoiceNo, DateTime, ReceiptQID_Name, CashierQID_Name, CustomerQID_Name
            // Total
            // [رقم إذن التسليم المسعر], [تاريخ اذن التسليم المسعر], [قيمة اذن التسليم المسعر]

            var iSID = row["isid"] || row["iSID"];
            var DateVal = row["DateTime"] || row["datetime"] || "";
            if (DateVal.length > 10) DateVal = DateVal.substring(0, 16).replace("T", " ");

            var Receipt = row["ReceiptQID_Name"] || "";
            var Cashier = row["CashierQID_Name"] || "";
            var Customer = row["CustomerQID_Name"] || "Walk-in";

            var Total = parseFloat(row["Total"] || "0").toFixed(2);

            // UPA Info (Arabic Columns)
            var PermitNo = row["رقم إذن التسليم المسعر"] || "-";
            var PermitDate = row["تاريخ اذن التسليم المسعر"] || "-";
            if (PermitDate !== "-" && PermitDate.length > 10) PermitDate = PermitDate.substring(0, 10);
            var PermitValue = row["قيمة اذن التسليم المسعر"] || "-";

            // Upload Status: If PermitNo exists, we assume it's uploaded/linked
            var isUploaded = (PermitNo !== "-" && PermitNo !== null && PermitNo !== "");
            var statusBadge = isUploaded ? '<span class="badge badge-success">Uploaded</span>' : '<span class="badge badge-warning">Pending</span>';

            rowdetails += '<tr>';
            rowdetails += '<td class="text-center">' + rownumber + '</td>';
            rowdetails += '<td class="text-center">' + DateVal + '</td>';
            rowdetails += '<td class="text-center font-weight-bold">' + iSID + '</td>';
            rowdetails += '<td class="text-center">' + Receipt + '</td>';
            rowdetails += '<td class="text-center">' + Cashier + '</td>';
            rowdetails += '<td class="text-center">' + Customer + '</td>';
            rowdetails += '<td class="text-center">' + Total + '</td>';
            rowdetails += '<td class="text-center text-info">' + PermitNo + '</td>';
            rowdetails += '<td class="text-center text-info">' + PermitDate + '</td>';
            rowdetails += '<td class="text-center text-info">' + PermitValue + '</td>';
            rowdetails += '<td class="text-center">';
            rowdetails += statusBadge + ' ';
            // View uses iSID to fetch specific record details. 
            // If not found, uses passed params (Total, Date) to start new.
            // Escape values just in case
            var sDate = DateVal.replace(/'/g, "\\'");
            var sTotal = Total;

            rowdetails += '<button type="button" class="btn btn-info btn-sm mr-1" onclick="TransactionUpload_Sel(\'' + iSID + '\', \'' + sTotal + '\', \'' + sDate + '\')"><i class="fas fa-eye"></i> View</button>';
            rowdetails += '<button type="button" class="btn btn-warning btn-sm" onclick="TransactionUpload_Attach(\'' + iSID + '\')"><i class="fas fa-paperclip"></i> Attach</button>';
            rowdetails += '</td>';
            rowdetails += '</tr>';

            rownumber++;
        }
        jQuery('#tbodyTransactionUpload').html(rowdetails);
    } else {
        jQuery('#tbodyTransactionUpload').html('<tr><td colspan="100" class="text-center p-3">No Data Found</td></tr>');
    }
}

// Select Item (Get Details)
function TransactionUpload_Sel(iSID, Total, TrxDate) {
    if (!iSID) return;

    var cred = jQuery('#inputhiddenCredential').val();
    cred = JSON.parse(cred);
    var arr = [cred.h, cred.m, cred.u];

    // Use dedicated method for full details
    var data = {
        Credential: arr,
        iSID: iSID
    };
    var srv = "/iServices/Core/Pos/Transaction_Upload.asmx/GetTransactionDetails";

    $.ajax({
        type: "POST",
        url: srv,
        data: JSON.stringify(data),
        contentType: "application/json; charset=utf-8",
        dataType: "json",
        success: function (response) {
            var result = response.d;
            var rows = JSON.parse(result);

            // Check if existing record found
            if (!rows.iData || rows.iData.length === 0) {
                // No record found in UPA_Transaction_Uploads.
                // Create a default object with grid values to start a new Insert.
                var newRow = {
                    "iSID": iSID,
                    "InvoiceAmount": Total || "", // Map Total -> InvoiceAmount
                    "InvoiceDate": TrxDate || ""  // Map Date -> InvoiceDate (needs formatting check)
                };
                // Construct a fake result structure that ViewTransactionUpload expects
                var fakeResult = JSON.stringify({ iData: [newRow], iClass: "Success", iMessage: "New Record" });
                ViewTransactionUpload(fakeResult);
            } else {
                // Existing record found
                ViewTransactionUpload(response.d);
            }
        },
        error: function (response) {
            console.log(response);
            alert('Error loading details');
        }
    });
}

// View (Populate Modal)
function ViewTransactionUpload(result) {
    var rows = JSON.parse(result);
    if (!rows.iData || rows.iData.length === 0) return;

    var row = rows.iData[0];

    // Helper to set value (Supports English Key OR Arabic Key map)
    var setVal = function (id, val) { $(id).val(val || ""); };
    // Helper to get from multiple possible keys
    var getRowVal = function (keys) {
        for (var i = 0; i < keys.length; i++) {
            if (row[keys[i]] !== undefined) return row[keys[i]];
        }
        return "";
    };

    $('#FormLbl').text('Edit Transaction Details');

    // Identifiers
    setVal('#input_iSID', getRowVal(["iSID", "رقم الفاتورة"]));
    setVal('#input_GroupInvoiceNo', getRowVal(["GroupInvoiceNo", "رقم الفاتورة المجمعة"]));
    setVal('#input_ExternalID', getRowVal(["ExternalID", "ID"]));
    setVal('#input_CompanyName', getRowVal(["CompanyName", "اسم الشركة"]));
    setVal('#input_CompanyCode_UPA', getRowVal(["CompanyCode_UPA", "كود الشركة (UPA)"]));
    setVal('#input_ReceiverEntity', getRowVal(["ReceiverEntity", "الجهة المستلمة"]));
    setVal('#input_ReceiverCode_UPA', getRowVal(["ReceiverCode_UPA", "كود الجهة المستلمة (UPA)"]));
    setVal('#input_HighLevel', getRowVal(["HighLevel", "المستوى الاعلى"]));
    setVal('#input_HighAdminEntity', getRowVal(["HighAdminEntity", "الجهة الادارية العليا"]));

    setVal('#input_SupplyOrderNo', getRowVal(["SupplyOrderNo", "رقم امر التوريد"]));
    setVal('#input_SupplyOrderDate', FormatDateInfo(getRowVal(["SupplyOrderDate", "تاريخ أمر التوريد"]), "Date"));

    setVal('#input_InvoiceAmount', getRowVal(["InvoiceAmount", "قيمة الفاتورة"]));
    setVal('#input_PricedPermitAmount', getRowVal(["PricedPermitAmount", "قيمة الإذن المسعر"]));
    setVal('#input_RetainedAmount', getRowVal(["RetainedAmount", "قيمة المحتجز"]));
    setVal('#input_CurrencyCode', getRowVal(["CurrencyCode", "العمله"]));
    setVal('#input_AmountEGP', getRowVal(["AmountEGP", "المعادل جم"]));
    setVal('#input_DeliveryPermitNo', getRowVal(["DeliveryPermitNo", "رقم اذن التسليم المسعر"]));

    setVal('#input_InvoiceDate', FormatDateInfo(getRowVal(["InvoiceDate", "تاريخ الفاتورة"]), "Date"));
    setVal('#input_ActualDeliveryDate', FormatDateInfo(getRowVal(["ActualDeliveryDate", "تاريخ التسليم الفعلى"]), "Date"));

    setVal('#input_PaymentStatus', getRowVal(["PaymentStatus", "مسدد/غير مسدد"]));
    setVal('#input_PaymentBatchNo', getRowVal(["PaymentBatchNo", "رقم دفعه السداد"]));
    setVal('#input_PaymentDate', FormatDateInfo(getRowVal(["PaymentDate", "تاريخ السداد"]), "Date"));

    setVal('#input_LocalOrImported', getRowVal(["LocalOrImported", "محلى/مستورد"]));
    setVal('#input_TaxableAmount', getRowVal(["TaxableAmount", "خاضع"]));
    setVal('#input_NonTaxableAmount', getRowVal(["NonTaxableAmount", "غير خاضع"]));
    setVal('#input_ReturnsAmount', getRowVal(["ReturnsAmount", "مرتجعات"]));
    setVal('#input_InspectionAddition', getRowVal(["InspectionAddition", "فحص و إضافة"]));
    setVal('#input_Notes', getRowVal(["Notes", "ملاحظات"]));
    setVal('#input_DueDate', FormatDateInfo(getRowVal(["DueDate", "الإستحقاق"]), "Date"));
    setVal('#input_ActualInvoiceReceiveDate', FormatDateInfo(getRowVal(["ActualInvoiceReceiveDate", "تاريخ الاستلام الفعلى للفاتورة الجديده"]), "Date"));
    setVal('#input_ActualInspectionReceiveDate', FormatDateInfo(getRowVal(["ActualInspectionReceiveDate", "تاريخ الاستلام الفعلى للفحص والاضافة"]), "Date"));

    setVal('#input_UPAInvoiceStatus', getRowVal(["UPAInvoiceStatus", "موقف الفاتورة UPA"]));
    setVal('#input_CollectorName', getRowVal(["CollectorName", "Collector name"]));
    setVal('#input_GP', getRowVal(["GP", "GP"]));
    setVal('#input_FiscalInvoiceDate', FormatDateInfo(getRowVal(["FiscalInvoiceDate", "تاريخ الفاتورة سنة مالية"]), "Date"));
    setVal('#input_ApprovedBy', getRowVal(["ApprovedBy", "المعتمد"]));
    setVal('#input_PermitBoxType', getRowVal(["PermitBoxType", "نوع الصندوق بالإذن"]));
    setVal('#input_InspectionBoxType', getRowVal(["InspectionBoxType", "نوع الصندوق بالفحص"]));
    setVal('#input_NormalStamps', getRowVal(["NormalStamps", "دمغات عادية"]));
    setVal('#input_ExtraStamps', getRowVal(["ExtraStamps", "دمغات إضافية"]));
    setVal('#input_CommercialIndustrialProfit', getRowVal(["CommercialIndustrialProfit", "ارباح تجارية وصناعية"]));
    setVal('#input_VAT', getRowVal(["VAT", "ضريبة قيمة مضافة"]));
    setVal('#input_DelayPenalty', getRowVal(["DelayPenalty", "غرامة التأخير"]));
    setVal('#input_ReturnsClaims', getRowVal(["ReturnsClaims", "المرتجعات ومطالبات"]));
    setVal('#input_MiscRevenues', getRowVal(["MiscRevenues", "ايرادات متنوعه"]));
    setVal('#input_NetDeductionFromAdvances', getRowVal(["NetDeductionFromAdvances", "صافى الاستنزال من الدفعات المقدمة"]));
    setVal('#input_NetTransferredToBank', getRowVal(["NetTransferredToBank", "صافى محول إلى البنك (صرف مباشر)"]));

    // Excel / Text inputs
    $('#textareaDescription').val(getRowVal(["Notes", "ملاحظات"]));

    // Hide Excel, Show Detail
    $('#div_ExcelSection').hide();
    $('#div_DetailedInputs').show();

    $('.bs-addDef-modal-lg').modal('show');
}

// Wrapper
function saveOrUpdate() {
    if ($('#div_ExcelSection').is(':visible')) {
        var fileInput = document.getElementById('inputGroupFile01');
        if (fileInput && fileInput.files && fileInput.files.length > 0) {
            HandleExcelUpload(fileInput);
        } else {
            alert("Please select an Excel file.");
        }
    } else {
        SaveManual();
    }
}

// Save Single Record (Manual)
function SaveManual() {
    var args = [];
    var val = function (id) { return $('#' + id).val() || ""; };

    // Map 0-46
    args.push(val('input_iSID')); // 0
    args.push(val('input_GroupInvoiceNo')); // 1
    args.push(val('input_ExternalID')); // 2
    args.push(val('input_CompanyName')); // 3
    args.push(val('input_CompanyCode_UPA')); // 4
    args.push(val('input_ReceiverEntity')); // 5
    args.push(val('input_ReceiverCode_UPA')); // 6
    args.push(val('input_HighLevel')); // 7
    args.push(val('input_HighAdminEntity')); // 8
    args.push(val('input_SupplyOrderNo')); // 9
    args.push(val('input_SupplyOrderDate')); // 10
    args.push(val('input_InvoiceAmount')); // 11
    args.push(val('input_PricedPermitAmount')); // 12
    args.push(val('input_RetainedAmount')); // 13
    args.push(val('input_CurrencyCode')); // 14
    args.push(val('input_AmountEGP')); // 15
    args.push(val('input_DeliveryPermitNo')); // 16
    args.push(val('input_InvoiceDate')); // 17
    args.push(val('input_ActualDeliveryDate')); // 18
    args.push(val('input_PaymentStatus')); // 19
    args.push(val('input_PaymentBatchNo')); // 20
    args.push(val('input_PaymentDate')); // 21
    args.push(val('input_LocalOrImported')); // 22
    args.push(val('input_TaxableAmount')); // 23
    args.push(val('input_NonTaxableAmount')); // 24
    args.push(val('input_ReturnsAmount')); // 25
    args.push(val('input_InspectionAddition')); // 26
    args.push(val('input_Notes')); // 27
    args.push(val('input_DueDate')); // 28
    args.push(val('input_ActualInvoiceReceiveDate')); // 29
    args.push(val('input_ActualInspectionReceiveDate')); // 30
    args.push(val('input_UPAInvoiceStatus')); // 31
    args.push(val('input_CollectorName')); // 32
    args.push(val('input_GP')); // 33
    args.push(val('input_FiscalInvoiceDate')); // 34
    args.push(val('input_ApprovedBy')); // 35
    args.push(val('input_PermitBoxType')); // 36
    args.push(val('input_InspectionBoxType')); // 37
    args.push(val('input_NormalStamps')); // 38
    args.push(val('input_ExtraStamps')); // 39
    args.push(val('input_CommercialIndustrialProfit')); // 40
    args.push(val('input_VAT')); // 41
    args.push(val('input_DelayPenalty')); // 42
    args.push(val('input_ReturnsClaims')); // 43
    args.push(val('input_MiscRevenues')); // 44
    args.push(val('input_NetDeductionFromAdvances')); // 45
    args.push(val('input_NetTransferredToBank')); // 46

    CallSaveService(args, function () {
        alert("Saved successfully.");
        $('.bs-addDef-modal-lg').modal('hide');
        TransactionUpload_Qry();
    });
}

function CallSaveService(args, onSuccess) {
    var cred = jQuery('#inputhiddenCredential').val();
    cred = JSON.parse(cred);
    var arr = [cred.h, cred.m, cred.u];

    var data = { Credential: arr, Data: args };
    var srv = "/iServices/Core/Pos/Transaction_Upload.asmx/POS_Transaction_Upload_Sp_Ins";

    $.ajax({
        type: "POST",
        url: srv,
        data: JSON.stringify(data),
        contentType: "application/json; charset=utf-8",
        dataType: "json",
        success: function (response) {
            var r = response.d ? JSON.parse(response.d) : response;
            if (r.iClass === "Success") {
                if (onSuccess) onSuccess();
            } else {
                alert("Error: " + r.iMessage);
            }
        },
        error: function (e) {
            console.log(e);
            alert("System Error.");
        }
    });
}

// Download Excel Template
function DownloadTemplate() {
    // Arabic Headers Matching the View/Schema
    var headers = [
        "رقم الفاتورة", "رقم الفاتورة المجمعة", "External ID", "اسم الشركة", "كود الشركة",
        "الجهة المستلمة", "Receiver Code", "المستوي الاعلى", "الجهة الادارية العليا", "رقم امر التوريد",
        "تاريخ امر التوريد", "الاجمالي", "قيمة الاذن المسعر", "قيمة المحتجز", "العملة",
        "Amount EGP", "رقم اذن التسليم المسعر", "تاريخ الفاتورة", "تاريخ التسليم", "حالة السداد",
        "رقم دفعة السداد", "تاريخ السداد", "محلي / مستورد", "خاضع", "غير خاضع",
        "مرتجعات", "فحص وإضافة", "ملاحظات", "Due Date", "تاريخ الاستلام الفعلى للفاتورة الجديده",
        "تاريخ الاستلام الفعلى للفحص والاضافة", "موقف الفاتورة UPA", "المحصل", "GP Code", "تاريخ الفاتورة سنة مالية",
        "Approved By", "نوع الصندوق بالإذن", "نوع الصندوق بالفحص", "دمغات عادية", "دمغات إضافية",
        "ارباح تجارية وصناعية", "ضريبة قيمة مضافة", "غرامة التأخير", "المرتجعات ومطالبات", "ايرادات متنوعه",
        "صافى الاستنزال من الدفعات المقدمة", "صافى محول إلى البنك"
    ];

    var wb = XLSX.utils.book_new();
    var ws = XLSX.utils.aoa_to_sheet([headers]);
    XLSX.utils.book_append_sheet(wb, ws, "Template");
    XLSX.writeFile(wb, "Transaction_Upload_Template.xlsx");
}

function PrepareExcelUpload() {
    cleardata();
    $('#FormLbl').text('Bulk Upload (Excel)');
    $('#div_ExcelSection').show();
    $('#div_DetailedInputs').hide();
}

function cleardata() {
    $('.form-control').val('');
}

function FormatDateInfo(Value, Format) {
    if (Value == "" || Value == null) return "";

    // Check if it's already a clean string like "2026-01-25..."
    if (typeof Value === 'string' && Value.indexOf("/Date(") === -1) {
        // Try to parse as standard date
        var simpleDate = new Date(Value);
        if (!isNaN(simpleDate.getTime())) {
            var y = simpleDate.getFullYear();
            var m = ("0" + (simpleDate.getMonth() + 1)).slice(-2);
            var d = ("0" + simpleDate.getDate()).slice(-2);
            if (Format == "Date") return y + "-" + m + "-" + d;

            var h = ("0" + simpleDate.getHours()).slice(-2);
            var min = ("0" + simpleDate.getMinutes()).slice(-2);
            var s = ("0" + simpleDate.getSeconds()).slice(-2);
            return y + "-" + m + "-" + d + " " + h + ":" + min + ":" + s;
        }
    }

    // Default ASP.NET AJAX /Date(...)/ handling
    var dateString = Value.substr(6);
    var currentTime = new Date(parseInt(dateString));
    var month = currentTime.getMonth() + 1;
    var day = currentTime.getDate();
    var year = currentTime.getFullYear();
    var hour = currentTime.getHours();
    var minutes = currentTime.getMinutes();
    var seconds = currentTime.getSeconds();

    if (month < 10) month = "0" + month;
    if (day < 10) day = "0" + day;
    if (hour < 10) hour = "0" + hour;
    if (minutes < 10) minutes = "0" + minutes;
    if (seconds < 10) seconds = "0" + seconds;

    if (Format == "Date") return year + "-" + month + "-" + day;
    return year + "-" + month + "-" + day + " " + hour + ":" + minutes + ":" + seconds;
}

function NormalizeExcelDate(val) {
    if (!val) return "";
    var date;
    // Check if number (Excel Serial Date)
    if (typeof val === 'number') {
        // Excel base date is usually Dec 30 1899 for Mac or something, but usually 25569 offset from Unix Epoch (1970).
        date = new Date((val - (25569)) * 86400 * 1000);
    } else {
        // String or other
        date = new Date(val);
    }

    if (isNaN(date.getTime())) return ""; // Invalid

    var y = date.getFullYear();
    var m = ("0" + (date.getMonth() + 1)).slice(-2);
    var d = ("0" + date.getDate()).slice(-2);
    return y + "-" + m + "-" + d;
}

// Handle Excel
function HandleExcelUpload(input) {
    if (input.files && input.files[0]) {
        var file = input.files[0];
        var reader = new FileReader();
        reader.onload = function (e) {
            var data = e.target.result;
            var workbook = XLSX.read(data, { type: 'binary' });
            var firstSheetName = workbook.SheetNames[0];
            var worksheet = workbook.Sheets[firstSheetName];
            var json_data = XLSX.utils.sheet_to_json(worksheet, { defval: "" });

            if (json_data && json_data.length > 0) {
                // DEBUG: Check headers for commonly missed columns
                var firstRow = json_data[0];
                var keys = Object.keys(firstRow);
                var targetKey = "تاريخ الاستلام الفعلى للفاتورة الجديده";
                if (!keys.includes(targetKey) && !keys.includes("ActualInvoiceReceiveDate")) {
                    alert("WARNING: Column '" + targetKey + "' NOT FOUND in Excel.\n\nFound Headers:\n" + keys.join("\n"));
                }

                var total = json_data.length;
                var processed = 0;

                function processRow(index) {
                    if (index >= total) {
                        alert("Upload Complete.");
                        TransactionUpload_Qry();
                        return;
                    }
                    var row = json_data[index];
                    var args = [];
                    // Helper
                    var get = function (k1, k2) { return row[k1] || row[k2] || ""; };

                    // Map 0-46
                    var rawID = get("رقم الفاتورة", "iSID");
                    args.push(rawID ? rawID.toString().trim() : "");
                    args.push(get("رقم الفاتورة المجمعة", "GroupInvoiceNo"));
                    args.push(get("External ID", "ExternalID"));
                    args.push(get("اسم الشركة", "CompanyName"));
                    args.push(get("كود الشركة", "CompanyCode")); // or CompanyCode_UPA
                    args.push(get("الجهة المستلمة", "ReceiverEntity"));
                    args.push(get("Receiver Code", "ReceiverCode"));
                    args.push(get("المستوي الاعلى", "HighLevel"));
                    args.push(get("الجهة الادارية العليا", "HighAdminEntity"));
                    args.push(get("رقم امر التوريد", "SupplyOrderNo"));
                    args.push(NormalizeExcelDate(get("تاريخ امر التوريد", "SupplyOrderDate")));
                    args.push(get("الاجمالي", "InvoiceAmount"));
                    args.push(get("قيمة الاذن المسعر", "PricedPermitAmount"));
                    args.push(get("قيمة المحتجز", "RetainedAmount"));
                    args.push(get("العملة", "CurrencyCode"));
                    args.push(get("Amount EGP", "AmountEGP"));
                    args.push(get("رقم اذن التسليم المسعر", "DeliveryPermitNo"));
                    args.push(NormalizeExcelDate(get("تاريخ الفاتورة", "InvoiceDate")));
                    args.push(NormalizeExcelDate(get("تاريخ التسليم", "ActualDeliveryDate")));
                    // Payment Status variations
                    var payStatus = row["حالة السداد"] || row["مسدد/غير مسدد"] || row["مسدد / غير مسدد"] || row["PaymentStatus"] || "";
                    args.push(payStatus);
                    args.push(get("رقم دفعة السداد", "PaymentBatchNo"));
                    args.push(NormalizeExcelDate(get("تاريخ السداد", "PaymentDate")));
                    args.push(get("محلي / مستورد", "LocalOrImported"));
                    args.push(get("خاضع", "TaxableAmount"));
                    args.push(get("غير خاضع", "NonTaxableAmount"));
                    args.push(get("مرتجعات", "ReturnsAmount"));
                    args.push(get("فحص وإضافة", "InspectionAddition"));
                    args.push(get("ملاحظات", "Notes"));
                    // Try Arabic Header, then English
                    var dueDate = row["الإستحقاق"] || row["الاستحقاق"] || row["Due Date"] || row["DueDate"];
                    // Try to normalize as date, if fails (returns ""), use the raw text
                    args.push(NormalizeExcelDate(dueDate) || dueDate || "");
                    args.push(NormalizeExcelDate(get("تاريخ الاستلام الفعلى للفاتورة الجديده", "ActualInvoiceReceiveDate")));
                    args.push(NormalizeExcelDate(get("تاريخ الاستلام الفعلى للفحص والاضافة", "ActualInspectionReceiveDate")));
                    args.push(get("موقف الفاتورة UPA", "UPAInvoiceStatus"));
                    args.push(get("المحصل", "CollectorName"));
                    args.push(get("GP Code", "GP"));
                    args.push(NormalizeExcelDate(get("تاريخ الفاتورة سنة مالية", "FiscalInvoiceDate")));
                    args.push(get("Approved By", "ApprovedBy"));
                    args.push(get("نوع الصندوق بالإذن", "PermitBoxType"));
                    args.push(get("نوع الصندوق بالفحص", "InspectionBoxType"));
                    args.push(get("دمغات عادية", "NormalStamps"));
                    args.push(get("دمغات إضافية", "ExtraStamps"));
                    args.push(get("ارباح تجارية وصناعية", "CommercialIndustrialProfit"));
                    args.push(get("ضريبة قيمة مضافة", "VAT"));
                    args.push(get("غرامة التأخير", "DelayPenalty"));
                    args.push(get("المرتجعات ومطالبات", "ReturnsClaims"));
                    args.push(get("ايرادات متنوعه", "MiscRevenues"));
                    args.push(get("صافى الاستنزال من الدفعات المقدمة", "NetDeductionFromAdvances"));
                    args.push(get("صافى محول إلى البنك", "NetTransferredToBank"));

                    CallSaveService(args, function () {
                        processed++;
                        processRow(index + 1);
                    });
                }

                if (confirm("Upload " + total + " records?")) {
                    processRow(0);
                }
            }
        };
        reader.readAsBinaryString(file);
    }
}

// Attachment Logic
function TransactionUpload_Attach(iSID) {
    if (!iSID) return;

    $('#attachModalContainer').html('<div class="text-center p-5"><div class="spinner-border text-primary" role="status"><span class="sr-only">Loading...</span></div></div>');
    $('#attachModal').modal('show');

    var cred = jQuery('#inputhiddenCredential').val();
    if (!cred) return;

    // Use POS-Transaction_Uploads as ReferenceModule
    var ReferenceModule = "POS-Transaction_Uploads";

    // Encode parameters as used in other modules
    var credParam = cred.replaceAll('"', "|");

    // Construct iframe URL
    // ReferenceID is iSID (Invoice Number)
    // SourceQID1-3 are generally system/user context, here we can use null or current user if available
    var iAccountQID = "00000000-0000-0000-0000-000000000000";
    try {
        var credObj = JSON.parse(cred);
        if (credObj.u && credObj.u.length > 30) iAccountQID = credObj.u;
    } catch (e) { }

    // SourceQID1-3 and iAccountQID in File_Upload.asmx.cs require valid GUIDs (no safety checks in the backend).
    var EmptyGuid = "00000000-0000-0000-0000-000000000000";
    var iframeUrl = "/iComponents/File_Upload?parmams=ReferenceID:|" + iSID + "|,ReferenceModule:|" + ReferenceModule + "|,SourceQID1:|" + EmptyGuid + "|,SourceQID2:|" + EmptyGuid + "|,SourceQID3:|" + EmptyGuid + "|,SourceSID:null,SourceID:null,iAccountQID:|" + iAccountQID + "|&cred=" + credParam;

    var uploadIframe = '<iframe class="embed-responsive-item" src="' + iframeUrl + '" width="100%" height="100%" frameborder="0"></iframe>';

    setTimeout(function () {
        $('#attachModalContainer').html(uploadIframe);
    }, 500);
}
