//ValueQID
//function selectValueCommands() {
//    jQuery('#divMessage').remove();
//    jQuery('#divShowProgress').remove();

//    let value = jQuery('#SelectValue').val();

//    if (value !== 'Load') {
//        return;
//    }

//    jQuery('#loadValueOption').remove();

//    $("#loadValue").removeClass(["d-none"]);

//    var cred;

//    cred = jQuery('#inputhiddenCredential').val();

//    cred = JSON.parse(cred);
//    var arr = [];
//    arr.push(cred.h);
//    arr.push(cred.m);
//    arr.push(cred.u);

//    var argument = [];
//    argument.push('');//iQID
//    argument.push('');//ExtensionQID
//    argument.push('');//Top
//    argument.push('');//Where
//    argument.push('');//Keyword
//    argument.push('Order By [Name] ASC');//Order

//    var data = { Credential: arr, Data: argument };
//    var datastr = JSON.stringify(data);
//    var srv = "/iServices/Core/Wrm/Extension_Values.asmx/iWrm_Extension_Values_Sp_Qry";

//    $.ajax(
//        {
//            type: "POST",
//            url: srv,
//            data: datastr,
//            contentType: "application/json; charset=utf-8",
//            dataType: "json",
//            //async: "true",
//            //cache: "false",
//            success: function (response) {
//                initValueCommands(response.d);
//                jQuery('#loadValue').addClass(["d-none"]);
//                jQuery('#reqValueQIDLbl').addClass(["d-none"]);
//            },
//            error: function (response, status, err) {
//                AlertDissmissalText(err, "Danger", "#SelectValue", "before");
//            }
//        });


//}

//function initValueCommands(result) {

//    var rows = JSON.parse(result);
//    var msg = rows.iMessage;
//    var cls = rows.iClass;

//    if (cls !== "Success") {
//        AlertDissmissalText(msg, cls, "#SelectValue", "before");
//        return;
//    }

//    let valueoption = '<optgroup id="optgroupvalueoptions" label="Value List">\n';

//    if (rows.iData.length === 0) {
//        valueoption += '<option value=""> No Data To Provide</option>\n';
//    }

//    for (z = 0; z < rows.iData.length; ++z) {
//        let row = rows.iData[z];
//        let iQID = row["iQID"];
//        let ValueName = row["Name"];
//        valueoption += '<option value="' + iQID + '">' + ValueName + '</option>\n';
//    }
//    valueoption += '</optgroup>';
//    jQuery('#SelectValue').append(valueoption);
//}

//function getSeries(ValueQID) {
//    jQuery('#divMessage').remove();
//    jQuery('#divShowProgress').remove();

//    var cred;

//    cred = jQuery('#inputhiddenCredential').val();

//    cred = JSON.parse(cred);
//    var arr = [];
//    arr.push(cred.h);
//    arr.push(cred.m);
//    arr.push(cred.u);

//    var argument = [];
//    if (ValueQID === 'Load' || ValueQID === '')
//        return;
//    argument.push(ValueQID);//iQID
//    //let ExtensionQID = $('#inputhiddenExtention').val();
//    //argument.push(ExtensionQID);//ExtensionQID
//    argument.push('');//ExtensionQID
//    argument.push('');//Top
//    argument.push('');//Where
//    argument.push('');//Keyword
//    argument.push('Order By [Name] ASC');//Order

//    var data = { Credential: arr, Data: argument };
//    var datastr = JSON.stringify(data);
//    var srv = "/iServices/Core/Wrm/Extension_Values.asmx/iWrm_Extension_Values_Sp_Qry";

//    $.ajax(
//        {
//            type: "POST",
//            url: srv,
//            data: datastr,
//            contentType: "application/json; charset=utf-8",
//            dataType: "json",
//            //async: "true",
//            //cache: "false",
//            success: function (response) {
//                initValueSeries(response.d);
//            },
//            error: function (response, status, err) {
//                AlertDissmissalText(err, "Danger", "#SelectValue", "before");
//            }
//        });


//}

//function initValueSeries(result) {
//    var rows = JSON.parse(result);
//    var msg = rows.iMessage;
//    var cls = rows.iClass;


//    if (cls !== "Success") {
//        AlertDissmissalText(msg, cls, "#SelectProduct", "before");
//        return;
//    }

//    let stringRow = JSON.stringify(rows.iData[0]);
//    let row = JSON.parse(stringRow);

//    let iQID = row["iQID"];
//    let Series = row["Series"];
//    $('#inputValueSeries').val(Series);

//}

////CopySID
//function selectCopyCommands() {
//    jQuery('#divMessage').remove();
//    jQuery('#divShowProgress').remove();

//    let copy = jQuery('#SelectCopy').val();

//    if (copy !== 'Load') {
//        return;
//    }

//    jQuery('#loadCopyOption').remove();

//    $("#loadCopy").removeClass(["d-none"]);

//    var cred;

//    cred = jQuery('#inputhiddenCredential').val();

//    cred = JSON.parse(cred);
//    var arr = [];
//    arr.push(cred.h);
//    arr.push(cred.m);
//    arr.push(cred.u);

//    var argument = [];
//    argument.push('');//ProductQID
//    argument.push('');//SID
//    argument.push('');//Top
//    argument.push('');//Where
//    argument.push('');//Keyword
//    argument.push('Order By [SID] ASC');//Order

//    var data = { Credential: arr, Data: argument };
//    var datastr = JSON.stringify(data);
//    var srv = "/iServices/Core/Wrm/Product_Copies.asmx/iWrm_Product_Copies_Sp_Qry";

//    $.ajax(
//        {
//            type: "POST",
//            url: srv,
//            data: datastr,
//            contentType: "application/json; charset=utf-8",
//            dataType: "json",
//            //async: "true",
//            //cache: "false",
//            success: function (response) {
//                initCopyCommands(response.d);
//                jQuery('#loadCopy').addClass(["d-none"]);
//                jQuery('#reqCopySIDLbl').addClass(["d-none"]);
//            },
//            error: function (response, status, err) {
//                AlertDissmissalText(err, "Danger", "#SelectCopy", "before");
//            }
//        });


//}

//function initCopyCommands(result) {

//    var rows = JSON.parse(result);
//    var msg = rows.iMessage;
//    var cls = rows.iClass;

    
//    if (cls !== "Success") {
//        AlertDissmissalText(msg, cls, "#SelectCopy", "before");
//        return;
//    }

//    let copyoption = '<optgroup id="optgroupcopyoptions" label="Copy List">\n';

//    if (rows.iData.length === 0) {
//        copyoption += '<option value=""> No Data To Provide</option>\n';
//    }

//    for (z = 0; z < rows.iData.length; ++z) {
//        let row = rows.iData[z];
//        let ProductQID = row["ProductQID"];
//        let SID = row["SID"];
//        let CopyName = row["ProductQID_Name"];
//        copyoption += '<option value="'+ ProductQID + ',' + SID + '">' + CopyName + '</option>\n';
//    }
//    copyoption += '</optgroup>';
//    jQuery('#SelectCopy').append(copyoption);
//}

//function getOriginNumber(CopySID) {
//    jQuery('#divMessage').remove();
//    jQuery('#divShowProgress').remove();

//    var cred;

//    cred = jQuery('#inputhiddenCredential').val();

//    cred = JSON.parse(cred);
//    var arr = [];
//    arr.push(cred.h);
//    arr.push(cred.m);
//    arr.push(cred.u);

//    var argument = [];

//    if (CopySID === 'Load' || CopySID === '')
//        return;

//    var Argus = CopySID.split(',', 2);
//    let ProductQID = Argus[0];
//    let SID = Argus[1];


//    argument.push(ProductQID);//ProductQID
//    argument.push(SID);//SID
//    argument.push('');//Top
//    argument.push('');//Where
//    argument.push('');//Keyword
//    argument.push('');//Order

//    var data = { Credential: arr, Data: argument };
//    var datastr = JSON.stringify(data);
//    var srv = "/iServices/Core/Wrm/Product_Copies.asmx/iWrm_Product_Copies_Sp_Qry";

//    $.ajax(
//        {
//            type: "POST",
//            url: srv,
//            data: datastr,
//            contentType: "application/json; charset=utf-8",
//            dataType: "json",
//            //async: "true",
//            //cache: "false",
//            success: function (response) {
//                initOriginNumber(response.d);
//            },
//            error: function (response, status, err) {
//                AlertDissmissalText(err, "Danger", "#SelectCopy", "before");
//            }
//        });


//}

//function initOriginNumber(result) {
//    var rows = JSON.parse(result);
//    var msg = rows.iMessage;
//    var cls = rows.iClass;


//    if (cls !== "Success") {
//        AlertDissmissalText(msg, cls, "#SelectCopy", "before");
//        return;
//    }

//    let stringRow = JSON.stringify(rows.iData[0]);
//    let row = JSON.parse(stringRow);

//    let iQID = row["iQID"];
//    let OriginNumber = row["OriginNumber"];
//    $('#inputOriginNumber').val(OriginNumber);

//}

////DetailBatchQID
////function selectDetailBatchCommands() {
////    jQuery('#divMessage').remove();
////    jQuery('#divShowProgress').remove();

////    let batch = jQuery('#SelectDetailBatch').val();

////    if (batch !== 'Load') {
////        return;
////    }

////    jQuery('#loadDetailBatchOption').remove();

////    jQuery('#loadDetailBatch').removeClass(["d-none"]);

////    var cred;

////    cred = jQuery('#inputhiddenCredential').val();

////    cred = JSON.parse(cred);
////    var arr = [];
////    arr.push(cred.h);
////    arr.push(cred.m);
////    arr.push(cred.u);

////    var argument = [];
////    argument.push('');//iQID
////    argument.push('');//WarehouseQID
////    argument.push('');//VendorQID
////    argument.push('');//Top
////    argument.push('');//Where
////    argument.push('');//Keyword
////    argument.push('Order By Description ASC');//Order

////    var data = { Credential: arr, Data: argument };
////    var datastr = JSON.stringify(data);
////    var srv = "/iServices/Core/Wrm/Batches.asmx/iWrm_Batches_Sp_Qry";

////    $.ajax(
////        {
////            type: "POST",
////            url: srv,
////            data: datastr,
////            contentType: "application/json; charset=utf-8",
////            dataType: "json",
////            //async: "true",
////            //cache: "false",
////            success: function (response) {
////                initDetailBatchCommands(response.d);
////                jQuery('#loadDetailBatch').addClass(["d-none"]);
////                jQuery('#reqDetailBatchQIDLbl').addClass(["d-none"]);
////            },
////            error: function (response, status, err) {
////                AlertDissmissalText(err, "Danger", "#SelectDetailBatch", "before");
////            }
////        });


////}

////function initDetailBatchCommands(result) {

////    var rows = JSON.parse(result);
////    var msg = rows.iMessage;
////    var cls = rows.iClass;

    
////    if (cls !== "Success") {
////        AlertDissmissalText(msg, cls, "#SelectDetailBatch", "before");
////        return;
////    }

////    let batchoption = '<optgroup id="optgroupdetailbatchoptions" label="Batch List">\n';

////    if (rows.iData.length === 0) {
////        batchoption += '<option value=""> No Data To Provide</option>\n';
////    }

////    for (z = 0; z < rows.iData.length; ++z) {
////        let row = rows.iData[z];
////        let iQID = row["iQID"];
////        let iUID = row["iUID"];
////        let BatchDescription = row["Description"];
////        batchoption += '<option value="' + iQID + '">' + BatchDescription + '</option>\n';
////    }
////    batchoption += '</optgroup>';
////    jQuery('#SelectDetailBatch').append(batchoption);
////}

////BatchSID
////function selectBatchSIDCommands() {
////    jQuery('#divMessage').remove();
////    jQuery('#divShowProgress').remove();

////    let batchSID = jQuery('#SelectBatchProduct').val();

////    if (batchSID !== 'Load') {
////        return;
////    }

////    jQuery('#loadBatchProductOption').remove();

////    $("#loadBatchProduct").removeClass(["d-none"]);

////    var cred;

////    cred = jQuery('#inputhiddenCredential').val();

////    cred = JSON.parse(cred);
////    var arr = [];
////    arr.push(cred.h);
////    arr.push(cred.m);
////    arr.push(cred.u);

////    var argument = [];
////    argument.push('');//BatchQID
////    argument.push('');//SID
////    argument.push('');//BarCode
////    argument.push('');//ProductQID
////    argument.push('');//batchSIDSID
////    argument.push('');//UomQID
////    argument.push('');//PackageQID
////    argument.push('');//ExtensionQID
////    argument.push('');//ValueQID
////    argument.push('');//WaehouseQID
////    argument.push('');//VendorQID
////    argument.push('');//CountryQID
////    argument.push('');//TransactionQID
////    argument.push('');//DetailID
////    argument.push('');//Top
////    argument.push('');//Where
////    argument.push('');//Keyword
////    argument.push('Order By [SID] ASC');//Order

////    var data = { Credential: arr, Data: argument };
////    var datastr = JSON.stringify(data);
////    var srv = "/iServices/Core/Wrm/Batch_Products.asmx/iWrm_Batch_Products_Sp_Qry";

////    $.ajax(
////        {
////            type: "POST",
////            url: srv,
////            data: datastr,
////            contentType: "application/json; charset=utf-8",
////            dataType: "json",
////            //async: "true",
////            //cache: "false",
////            success: function (response) {
////                initBatchSIDCommands(response.d);
////                jQuery('#loadBatchProduct').addClass(["d-none"]);
////                jQuery('#reqBatchSIDLbl').addClass(["d-none"]);
////            },
////            error: function (response, status, err) {
////                AlertDissmissalText(err, "Danger", "#SelectBatchProduct", "before");
////            }
////        });


////}

////function initBatchSIDCommands(result) {

////    var rows = JSON.parse(result);
////    var msg = rows.iMessage;
////    var cls = rows.iClass;


////    if (cls !== "Success") {
////        AlertDissmissalText(msg, cls, "#SelectBatchProduct", "before");
////        return;
////    }

////    let BatchProductoption = '<optgroup id="optgroupBatchProduct" label="Batch Product List">\n';

////    if (rows.iData.length === 0) {
////        BatchProductoption += '<option value=""> No Data To Provide</option>\n';
////    }

////    for (z = 0; z < rows.iData.length; ++z) {
////        let row = rows.iData[z];
////        let SID = row["SID"];
////        let BatchQID = row["BatchQID"];
////        let BatchName = row["BatchQID_Name"];
////        let ProductName = row["ProductQID_Name"];
////        BatchProductoption += '<option value="' + BatchQID + ',' + SID + '">' + SID + ' - ' + BatchName + ' - ' + ProductName + '</option>\n';
////    }
////    BatchProductoption += '</optgroup>';
////    jQuery('#SelectBatchProduct').append(BatchProductoption);
////}

////BatchSID
//function getExpiredDate(BatchSID) {
//    jQuery('#divMessage').remove();
//    jQuery('#divShowProgress').remove();

//    var cred;

//    cred = jQuery('#inputhiddenCredential').val();

//    cred = JSON.parse(cred);
//    var arr = [];
//    arr.push(cred.h);
//    arr.push(cred.m);
//    arr.push(cred.u);

//    var argument = [];

//    if (BatchSID === 'Load' || BatchSID === '')
//        return;

//    var Argus = BatchSID.split(',', 2);
//    let BatchQID = Argus[0];
//    let SID = Argus[1];

//    argument.push(BatchQID);//BatchQID
//    argument.push(SID);//SID
//    argument.push('');//BarCode
//    argument.push('');//ProductQID
//    argument.push('');//batchSIDSID
//    argument.push('');//UomQID
//    argument.push('');//PackageQID
//    argument.push('');//ExtensionQID
//    argument.push('');//ValueQID
//    argument.push('');//WaehouseQID
//    argument.push('');//VendorQID
//    argument.push('');//CountryQID
//    argument.push(''); //TransactionQID
//    argument.push(''); //DetailID
//    argument.push('');//Top
//    argument.push('');//Where
//    argument.push('');//Keyword
//    argument.push('');//Order

//    var data = { Credential: arr, Data: argument };
//    var datastr = JSON.stringify(data);
//    var srv = "/iServices/Core/Wrm/Batch_Products.asmx/iWrm_Batch_Products_Sp_Qry";

//    $.ajax(
//        {
//            type: "POST",
//            url: srv,
//            data: datastr,
//            contentType: "application/json; charset=utf-8",
//            dataType: "json",
//            //async: "true",
//            //cache: "false",
//            success: function (response) {
//                initExpiredDate(response.d);
//            },
//            error: function (response, status, err) {
//                AlertDissmissalText(err, "Danger", "#SelectBatchProduct", "before");
//            }
//        });
//}

//function initExpiredDate(result) {
//    var rows = JSON.parse(result);
//    var msg = rows.iMessage;
//    var cls = rows.iClass;


//    if (cls !== "Success") {
//        AlertDissmissalText(msg, cls, "#SelectBatchProduct", "before");
//        return;
//    }

//    let stringRow = JSON.stringify(rows.iData[0]);
//    let row = JSON.parse(stringRow);
        
//    let ExpiredDate = row["ExpiredDate"];
//    $('#inputExpiredDate').val(ExpiredDate);

//}