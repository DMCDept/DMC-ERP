jQuery(window).ready(
    function () {
        //$('#FilterByBatch').prop('disabled', true);
        //jQuery('#loadBatch').remove();
        $('#FilterByBatchProduct').prop('disabled', true);
        jQuery('#loadBatchProduct').remove();
        InitLocalBalances();

        //$("#FilterByYear").change(function () {
        //    let YearQID = $('#FilterByYear  option:selected').val();//YearQID
        //    //if (YearQID === null || YearQID === "undefined" || YearQID === "Select")
        //    if (YearQID === null && YearQID === "undefined" && YearQID === "")
        //        $('#FilterByPeriod').prop('disabled', true);
        //    else
        //        $('#FilterByPeriod').prop('disabled', false);
        //    filterPeriodCommands(YearQID);
        //});

    }
);

//Filters
//filterYearQID
//function filterYearsCommands() {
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
//    argument.push('');//iQID
//    argument.push('');//Top
//    argument.push('');//Where
//    argument.push('');//Keyword
//    argument.push('Order By [iUID] ASC');//Order

//    var data = { Credential: arr, Data: argument };
//    var datastr = JSON.stringify(data);
//    var srv = "/iServices/Core/Wrm/Warehouse_Years.asmx/iWrm_Warehouse_Years_Sp_Qry";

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
//                initYearsFilter(response.d);
//                jQuery('#loadYear').remove();
//            },
//            error: function (response, status, err) {
//                AlertDissmissalText(err, "Danger", "#FilterByYear", "before");
//            }
//        });


//}

//function initYearsFilter(result) {
//    var rows = JSON.parse(result);
//    var msg = rows.iMessage;
//    var cls = rows.iClass;

//    if (cls !== "Success") {
//        AlertDissmissalText(msg, cls, "#FilterByYear", "before");
//        return;
//    }

//    let yearsfilter = '<optgroup id="optgroupyearsfilter" label="Years List">\n';

//    if (rows.iData.length === 0) {
//        yearsfilter += '<option value=""> No Data To Provide</option>\n';
//    }

//    for (z = 0; z < rows.iData.length; ++z) {
//        let row = rows.iData[z];
//        let iQID = row["iQID"];
//        let iUID = row["iUID"];
//        let YearName = row["Name"];
//        yearsfilter += '<option value="' + iQID + '">' + YearName + '</option>\n';
//    }
//    yearsfilter += '</optgroup>';
//    jQuery('#FilterByYear').append(yearsfilter);
//}

//filterPeriodQID
//function filterPeriodCommands(YearQID) {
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
//    //argument.push(''); //YearQID
//    //if (YearQID === null || YearQID === "undefined" || YearQID === "Select")
//    if (YearQID === null && YearQID === 'undefined' && YearQID === '')
//        argument.push('');//YearQID
//    else
//        argument.push(YearQID);    //YearQID 
//    argument.push('');//iQID
//    argument.push('');//Top
//    argument.push('');//Where
//    argument.push('');//Keyword
//    argument.push('Order By [iUID] ASC');//Order

//    var data = { Credential: arr, Data: argument };
//    var datastr = JSON.stringify(data);
//    var srv = "/iServices/Core/Wrm/Warehouse_Year_Periods.asmx/iWrm_Warehouse_Year_Periods_Sp_Qry";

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
//                initPeriodFilter(response.d);
//                jQuery('#loadPeriod').remove();
//            },
//            error: function (response, status, err) {
//                AlertDissmissalText(err, "Danger", "#FilterByPeriod", "before");
//            }
//        });


//}

//function initPeriodFilter(result) {
//    var rows = JSON.parse(result);
//    var msg = rows.iMessage;
//    var cls = rows.iClass;

//    if (cls !== "Success") {
//        AlertDissmissalText(msg, cls, "#FilterByPeriod", "before");
//        return;
//    }

//    let periodfilter = '<optgroup id="optgroupperiodfilter" label="Periods List">\n';

//    if (rows.iData.length === 0) {
//        periodfilter += '<option value=""> No Data To Provide</option>\n';
//    }

//    for (z = 0; z < rows.iData.length; ++z) {
//        let row = rows.iData[z];
//        let iQID = row["iQID"];
//        let iUID = row["iUID"];
//        let PeriodName = row["Name"];
//        periodfilter += '<option value="' + iQID + '">' + PeriodName + '</option>\n';
//    }
//    periodfilter += '</optgroup>';
//    jQuery('#FilterByPeriod').append(periodfilter);
//}

//filterProductCategoryQID
//function filterProductCategoryCommands() {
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
//    argument.push(''); //iQID
//    argument.push(''); //CategoryQID
//    argument.push('');//Top
//    argument.push('');//Where
//    argument.push('');//Keyword
//    argument.push('Order By [iUID] ASC');//Order

//    var data = { Credential: arr, Data: argument };
//    var datastr = JSON.stringify(data);
//    var srv = "/iServices/Core/Wrm/Product_Categories.asmx/iWrm_Product_Categories_Sp_Qry";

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
//                initProductCategoryFilter(response.d);
//                jQuery('#loadProductCategory').remove();
//            },
//            error: function (response, status, err) {
//                AlertDissmissalText(err, "Danger", "#FilterByProductCategory", "before");
//            }
//        });


//}

//function initProductCategoryFilter(result) {

//    var rows = JSON.parse(result);
//    var msg = rows.iMessage;
//    var cls = rows.iClass;

//    if (cls !== "Success") {
//        AlertDissmissalText(msg, cls, "#FilterByProductCategory", "before");
//        return;
//    }

//    let productCategoryoption = '<optgroup id="optgroupproductCategoryoptions" label="Product List">\n';

//    if (rows.iData.length === 0) {
//        productCategoryoption += '<option value=""> No Data To Provide</option>\n';
//    }

//    for (z = 0; z < rows.iData.length; ++z) {
//        let row = rows.iData[z];
//        let iQID = row["iQID"];
//        let DescriptionPath = row["DescriptionPath"];
//        let iUID = row["iUID"];
//        productCategoryoption += '<option value="' + iQID + '">' + iUID + ' - ' + DescriptionPath + '</option>\n';
//    }
//    productCategoryoption += '</optgroup>';
//    jQuery('#FilterByProductCategory').append(productCategoryoption);
//}

//filterWarehouseQID
function filterWarehouseCommands() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    var cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);

    var argument = [];
    argument.push('');//iQID
    argument.push('');//WarehouseQID
    argument.push('');//TypeQID
    argument.push('');//ClassQID
    argument.push('');//CategoryQID
    argument.push('');//DegreeQID
    argument.push('');//KeeperQID
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('Order By Name ASC');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Wrm/Warehouses.asmx/iWrm_Warehouses_Sp_Qry";

    $.ajax(
        {
            type: "POST",
            url: srv,
            data: datastr,
            contentType: "application/json; charset=utf-8",
            dataType: "json",
            //async: "true",
            //cache: "false",
            success: function (response) {
                initWarehouseFilter(response.d);
                jQuery('#loadWarehouse').remove();
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#FilterByWarehouse", "before");
            }
        });


}

function initWarehouseFilter(result) {
    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#FilterByWarehouse", "before");
        return;
    }

    let warehousefilter = '<optgroup id="optgroupwarehousefilter" label="Warehouse List">\n';

    if (rows.iData.length === 0) {
        warehousefilter += '<option value=""> No Data To Provide</option>\n';
    }

    for (z = 0; z < rows.iData.length; ++z) {
        let row = rows.iData[z];
        let iQID = row["iQID"];
        let iUID = row["iUID"];
        let WarehouseName = row["Name"];
        warehousefilter += '<option value="' + iQID + '">' + WarehouseName + '</option>\n';
    }
    warehousefilter += '</optgroup>';
    jQuery('#FilterByWarehouse').append(warehousefilter);
}

//filterProductQID
function filterProductCommands() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    var cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);

    var argument = [];
    argument.push('');//iQID
    argument.push('');//RootQID
    argument.push('');//ExtensionQID
    argument.push('');//TypeQID
    argument.push('');//CategoryQID
    argument.push('');//ClassQID
    argument.push('');//SeasonQID
    argument.push('');//FamilyQID
    argument.push('');//BrandQID
    argument.push('');//MaterialQID
    argument.push('');//DegreeQID
    argument.push('');//VendorQID
    argument.push('');//OriginQID
    argument.push('');//UomQID
    argument.push('');//PackageQID
    argument.push('');//TaxQID
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('Order By [Name] ASC');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Wrm/Products.asmx/iWrm_Products_Sp_Qry";

    $.ajax(
        {
            type: "POST",
            url: srv,
            data: datastr,
            contentType: "application/json; charset=utf-8",
            dataType: "json",
            //async: "true",
            //cache: "false",
            success: function (response) {
                initProductFilter(response.d);
                jQuery('#loadProduct').remove();
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#FilterByProduct", "before");
            }
        });


}

function initProductFilter(result) {

    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;


    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#FilterByProduct", "before");
        return;
    }

    let productoption = '<optgroup id="optgroupproductoptions" label="Product List">\n';

    if (rows.iData.length === 0) {
        productoption += '<option value=""> No Data To Provide</option>\n';
    }

    for (z = 0; z < rows.iData.length; ++z) {
        let row = rows.iData[z];
        let iQID = row["iQID"];
        let ProductName = row["Name"];
        let iUID = row["iUID"];
        productoption += '<option value="' + iQID + '">' + iUID + ' - ' + ProductName + '</option>\n';
    }
    productoption += '</optgroup>';
    jQuery('#FilterByProduct').append(productoption);
}

//function BatchBroduct_validation() {
//    //$('#FilterByBatchProduct').html('').select2();
//    //let batchoption = '<option value=""> Select Batch Product</option>\n';
//    //jQuery('#FilterByBatchProduct').append(batchoption);
//    //$("#FilterByBatchProduct").val($("#FilterByBatchProduct option:first").val());
//    //$("#FilterByBatchProduct").trigger('change');
//    //jQuery('#selectedBatchOption').remove();
//    //jQuery('#selectedBatchOption').

//    //  $('#selectedBatchOption option').val(function (idx, val) {
//    //    $(this).siblings('[value="' + val + '"]').remove();
//    //});

//    let BatchQID = jQuery('#FilterByBatch').val();
//    $('#FilterByBatchProduct').prop('disabled', false);
//    jQuery('#loadBatchProduct').add();
//    filterBatchProductCommands(BatchQID);
//}

//filterBatchQID
//function filterBatchCommands() {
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
//    argument.push(''); //iQID
//    argument.push(''); //WarehouseQID
//    argument.push(''); //VendorQID
//    argument.push(''); //Top
//    argument.push(''); //Where
//    argument.push(''); //Keyword
//    argument.push('Order By Description ASC');//Order

//    var data = { Credential: arr, Data: argument };
//    var datastr = JSON.stringify(data);
//    var srv = "/iServices/Core/Wrm/Batches.asmx/iWrm_Batches_Sp_Qry";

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
//                initBatchFilter(response.d);
//                jQuery('#loadBatch').remove();
//            },
//            error: function (response, status, err) {
//                AlertDissmissalText(err, "Danger", "#FilterByBatch", "before");
//            }
//        });


//}

//function initBatchFilter(result) {


//    var rows = JSON.parse(result);
//    var msg = rows.iMessage;
//    var cls = rows.iClass;

//    if (cls !== "Success") {
//        AlertDissmissalText(msg, cls, "#FilterByBatch", "before");
//        return;
//    }


//    //let stringRow = JSON.stringify(rows.iData[0]);
//    //let row = JSON.parse(stringRow);

//    //let iQID = row["iQID"];
//    //let iUID = row["iUID"];
//    //let BatchDescription = row["Description"];



//    //    let iQID = row["iQID"];
//    //    let iUID = row["iUID"];
//    //    let BatchDescription = row["Description"];

//    //let batchoption = '<option id="selectedBatchOption" value="' + iQID + '"  disapled>' + BatchDescription + '</option>\n';
//    //jQuery('#FilterByBatch').append(batchoption);
//    //jQuery('#FilterByBatch').val(iQID);
//    //$("#FilterByBatch").select2().on('select2:select', function (evt) {
//    //    $(this).attr("title", $(this).val());
//    //});
//    let batchoption = '<optgroup id="optgroupbatchoptions" label="Batch List">\n';

//    if (rows.iData.length === 0) {
//        batchoption += '<option value=""> No Data To Provide</option>\n';
//    }

//    for (z = 0; z < rows.iData.length; ++z) {
//        let row = rows.iData[z];
//        let iQID = row["iQID"];
//        let iUID = row["iUID"];
//        let BatID = row["BatID"];
//        batchoption += '<option value="' + iQID + '" >' + BatID + '</option>\n';
//    }
//    batchoption += '</optgroup>';
//    jQuery('#FilterByBatch').append(batchoption);
//}

//filterBatchSID
//function filterBatchProductCommands(BatchQID) {
//    jQuery('#divMessage').remove();
//    jQuery('#divShowProgress').remove();

//    var cred;

//    cred = jQuery('#inputhiddenCredential').val();

//    cred = JSON.parse(cred);
//    var arr = [];
//    arr.push(cred.h);
//    arr.push(cred.m);
//    arr.push(cred.u);

//    //var argu = result.split(';');

//    //var BatchQID = argu[0];
//    //var ProductQID = argu[1];

//    var argument = [];
//    argument.push(BatchQID); //BatchQID
//    argument.push(''); //SID
//    argument.push(''); //BarCode
//    argument.push(''); //ProductQID
//    argument.push(''); //CopySID
//    argument.push(''); //UomQID
//    argument.push(''); //PackageQID
//    argument.push(''); //ExtensionQID
//    argument.push(''); //ValueQID
//    argument.push(''); //WaehouseQID
//    argument.push(''); //VendorQID
//    argument.push(''); //CountryQID
//    argument.push(''); //TransactionQID
//    argument.push(''); //DetailID
//    argument.push(''); //Top
//    argument.push(''); //Where
//    argument.push(''); //Keyword
//    argument.push('Order By BatchQID ASC');//Order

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
//                initBatchProductFilter(response.d);
//                jQuery('#loadBatchProduct').remove();
//            },
//            error: function (response, status, err) {
//                AlertDissmissalText(err, "Danger", "#FilterByBatchProduct", "before");
//            }
//        });


//}

//function initBatchProductFilter(result) {

//    var rows = jQuery.parseJSON(result);
//    var msg = rows.iMessage;
//    var cls = rows.iClass;


//    if (cls !== "Success") {
//        AlertDissmissalText(msg, cls, "#FilterByBatchProduct", "before");
//        return;
//    }

//    $('#FilterByBatchProduct').html('');
//    $('#FilterByBatchProduct').append('<option>Select Batch Product</option>');
//    //let batchproductoption = '<optgroup id="optgroupbatchproductoptions" label="Batch Product List">\n';

//    if (rows.iData.length === 0) {
//        batchproductoption += '<option value=""> No Data To Provide</option>\n';
//    }

//    for (z = 0; z < rows.iData.length; ++z) {
//        let row = rows.iData[z];
//        let BatchQID = row.BatchQID;
//        let SID = row.SID;
//        let Lot = row.Lot;
//        let LocalOnHand = row.LocalOnHand;
//        let ExpiredDate = row.ExpiredDate;
//        let ExpiredDateSplit = ExpiredDate;
//        let d = ExpiredDateSplit.split("-");
//        let ExpiredDateNewForm = d[0] + '.' + d[1] + '.' + d[2];
//        let BatchQID_iUID = row.BatchQID_iUID;
//        let BatchQID_iVID = row.BatchQID_iVID;

//        let batchproductoption = '<option value="' + SID + '">' + Lot + ' -(' + ExpiredDateNewForm + ')' + ' -(' + LocalOnHand + ') / ' + BatchQID_iUID + ' -(' + BatchQID_iVID + ')' + '</option>\n';

//        //  let batchproductoption = '<option value="' + SID + '">' + ExpID + '</option>';

//        jQuery('#FilterByBatchProduct').append(batchproductoption);
//    }
//    //batchproductoption += '</optgroup>';

//}

//filterExtensionQID
//function filterExtensionCommands() {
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
//    argument.push('');//iQID   
//    argument.push('');//Top
//    argument.push('');//Where
//    argument.push('');//Keyword
//    argument.push('Order By Name ASC');//Order

//    var data = { Credential: arr, Data: argument };
//    var datastr = JSON.stringify(data);
//    var srv = "/iServices/Core/Wrm/Extensions.asmx/iWrm_Extensions_Sp_Qry";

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
//                initExtensionFilter(response.d);
//                jQuery('#loadExtension').remove();
//            },
//            error: function (response, status, err) {
//                AlertDissmissalText(err, "Danger", "#FilterByExtension", "before");
//            }
//        });


//}

//function initExtensionFilter(result) {

//    var rows = JSON.parse(result);
//    var msg = rows.iMessage;
//    var cls = rows.iClass;


//    if (cls !== "Success") {
//        AlertDissmissalText(msg, cls, "#FilterByExtension", "before");
//        return;
//    }

//    let extensionoption = '<optgroup id="optgroupextensionoption" label="Extension List">\n';

//    if (rows.iData.length === 0) {
//        extensionoption += '<option value=""> No Data To Provide</option>\n';
//    }

//    for (z = 0; z < rows.iData.length; ++z) {
//        let row = rows.iData[z];
//        let iQID = row["iQID"];
//        let iUID = row["iUID"];
//        let ExtensionName = row["Name"];
//        extensionoption += '<option value="' + iQID + '">' + ExtensionName + '</option>\n';
//    }
//    extensionoption += '</optgroup>';
//    jQuery('#FilterByExtension').append(extensionoption);
//}

//filterValueQID
//function filterValueCommands() {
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
//    argument.push(''); //iQID
//    argument.push(''); //ExtensionQID
//    argument.push('');//Top
//    argument.push('');//Where
//    argument.push('');//Keyword
//    argument.push('Order By ExtensionQID ASC');//Order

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
//                initValueFilter(response.d);
//                jQuery('#loadValue').remove();
//            },
//            error: function (response, status, err) {
//                AlertDissmissalText(err, "Danger", "#FilterByValue", "before");
//            }
//        });


//}

//function initValueFilter(result) {

//    var rows = JSON.parse(result);
//    var msg = rows.iMessage;
//    var cls = rows.iClass;


//    if (cls !== "Success") {
//        AlertDissmissalText(msg, cls, "#FilterByValue", "before");
//        return;
//    }

//    let extensionvalueoption = '<optgroup id="optgroupextensionvalueoption" label="Extension Value List">\n';

//    if (rows.iData.length === 0) {
//        extensionvalueoption += '<option value=""> No Data To Provide</option>\n';
//    }

//    for (z = 0; z < rows.iData.length; ++z) {
//        let row = rows.iData[z];
//        let iQID = row["iQID"];
//        let iUID = row["iUID"];
//        let ExtensionValueName = row["Name"];
//        let ExtensionValueSeries = row["Series"];
//        extensionvalueoption += '<option value="' + iQID + '">' + ExtensionValueName + ' | ' + ExtensionValueSeries + '</option>\n';
//    }
//    extensionvalueoption += '</optgroup>';
//    jQuery('#FilterByValue').append(extensionvalueoption);
//}

//Qry
function LocalBalances_Qry_Date() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    $("#LocalBalancesLoad-Date").removeClass(["d-none"]);

    var cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);


    var argument = [];
    argument.push(''); //WarehouseClassQID
    argument.push(''); //WarehouseDegreeQID
    argument.push(''); //WarehouseTypeQID
    let WarehouseQID = jQuery('#FilterByWarehouse').val();
    argument.push(WarehouseQID); //WarehouseQID
    argument.push(''); //ProductTypeQID
    argument.push(''); //ProductCategoryQID
    argument.push(''); //ProductClassQID
    argument.push(''); //ProductSeasonQID
    argument.push(''); //ProductFamilyQID
    argument.push(''); //ProductBrandQID
    argument.push(''); //ProductMaterialQID
    argument.push(''); //ProductDegreeQID
    argument.push(''); //ProductVendorQID
    argument.push(''); //ProductOriginQID
    let ProductQID = jQuery('#FilterByProduct').val();
    argument.push(ProductQID); //ProductQID
    argument.push(''); //ExtensionQID
    argument.push(''); //ValueQID
    argument.push(''); //BatchQID
    argument.push(''); //BatchSID
    let DateTime = jQuery('#inputDateTime').val();
    if (DateTime === ' ')
        DateTime = '';
    argument.push(DateTime);//Date     
    argument.push(''); //ShowZeroBalance
    argument.push(''); //GroupWarehouses
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('ORDER BY  [DateTime] ASC, [WarehouseQID_iUID] ASC, [ProductQID_iUID] ASC');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Wrm/Balances_Local.asmx/iWrm_LocalBalances_Qry_Date";

    $.ajax(
        {
            type: "POST",
            url: srv,
            data: datastr,
            contentType: "application/json; charset=utf-8",
            dataType: "json",
            //async: "true",
            //cache: "false",
            success: function (response) {
                ShowLocalBalance(response.d);
                stylebtns();
                $("#LocalBalancesLoad-Date").addClass(["d-none"]);
                AlertDissmissalText("Local Balance Generated Successfully!", "Success", "#divLocalBalances-Grid", "before");
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divLocalBalances", "before");
            }
        });


}

function ShowLocalBalance(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divLocalBalances", "before");
        return;
    }

    var row = rows.iData;

    $('#tableLocalBalances_Date').dataTable({
        destroy: true,
        data: row,
        sort: false,
        scrollY: "450px",
        pageLength: 100,
        lengthMenu: [[100, 150, 200, -1], ['100', '150', '200', 'Show All']],
        columns: [
            { 'data': 'WarehouseQID_iUID' },//0
            { 'data': 'WarehouseQID_Name' },//1
            { 'data': 'ProductQID_iUID' },//2
            { 'data': 'ProductQID_Name' },//3
            { 'data': 'BatchSID_Lot' },//4
            { 'data': 'ExpiredDate'},//5
            { 'data': 'Quantity' },//6
        ],
        drawCallback: function () {
            var api = this.api();
            $(api.column(6).footer()).html(
                api.column(6).data().sum().toLocaleString()
            );
        },
        dom: 'Bfrtip',
        buttons: [
            'copy', 'csv', 'excel', {
                'extend': 'pdfHtml5'
            }, 'print'//, 'pageLength'
        ]
    });
}

//Clear
function stylebtns() {
    $(".table-responsive .dt-button").addClass(["btn"]);
    $(".table-responsive .dt-button").addClass(["btn-info"]);
}

//init
function InitLocalBalances() {

    var url = "/iServices/Utilities/Encryption.asmx/GetCredential";
    ShowProgressSmall("#divPreloader");
    $.ajax(
        {
            type: "POST",
            url: url,
            //data: data,
            contentType: "application/json; charset=utf-8",
            dataType: "json",
            //async: "true",
            //cache: "false",
            success: function (response) {
                jQuery('#inputhiddenCredential').val(response.d);
                //filterYearsCommands();
                //filterPeriodCommands();
                filterWarehouseCommands();
                //filterProductCategoryCommands();
                filterProductCommands();
                //filterBatchCommands();
                //filterBatchProductCommands();               
                //filterExtensionCommands();
                //filterValueCommands();
                jQuery('#divShowProgress').remove();
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#loginform", "before");
                jQuery('#divShowProgress').remove();
            }
        });

}

