jQuery(window).ready(
    function () {
        //$('#FilterByBatch').prop('disabled', true);
        //jQuery('#loadBatch').remove();
        $('#FilterByBatchProduct').prop('disabled', true);
        jQuery('#loadBatchProduct').remove();
        InitLocalBalances();

        $("#FilterByYear").change(function () {
            let YearQID = $('#FilterByYear  option:selected').val();//YearQID
            //if (YearQID === null || YearQID === "undefined" || YearQID === "Select")
            if (YearQID === null && YearQID === "undefined" && YearQID === "")
                $('#FilterByPeriod').prop('disabled', true);
            else
                $('#FilterByPeriod').prop('disabled', false);
            filterPeriodCommands(YearQID);
        });

    }
);

//Filters
//filterYearQID
function filterYearsCommands() {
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
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('Order By [iUID] ASC');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Wrm/Warehouse_Years.asmx/iWrm_Warehouse_Years_Sp_Qry";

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
                initYearsFilter(response.d);
                jQuery('#loadYear').remove();
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#FilterByYear", "before");
            }
        });


}

function initYearsFilter(result) {
    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#FilterByYear", "before");
        return;
    }

    let yearsfilter = '<optgroup id="optgroupyearsfilter" label="Years List">\n';

    if (rows.iData.length === 0) {
        yearsfilter += '<option value=""> No Data To Provide</option>\n';
    }
    let SelectCurrentYear = '';

    for (z = 0; z < rows.iData.length; ++z) {
        let row = rows.iData[z];
        let iQID = row["iQID"];
        let iUID = row["iUID"];
        let YearName = row["Name"];
        yearsfilter += '<option value="' + iQID + '">' + YearName + '</option>\n';

        if (String(YearName).includes(currentYear)) {
            SelectCurrentYear = iQID;
        }
    }
    yearsfilter += '</optgroup>';
    jQuery('#FilterByYear').append(yearsfilter);

    jQuery('#FilterByYear').val(SelectCurrentYear);
    $("#FilterByYear").select2().on('select2:select', function (evt) {
        $(this).attr("title", $(this).val());
    });

    filterPeriodCommands(SelectCurrentYear);
}

//filterPeriodQID
function filterPeriodCommands(YearQID) {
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
    //argument.push(''); //YearQID
    //if (YearQID === null || YearQID === "undefined" || YearQID === "Select")
    if (YearQID === null && YearQID === 'undefined' && YearQID === '')
        argument.push('');//YearQID
    else
        argument.push(YearQID);    //YearQID 
    argument.push('');//iQID
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('Order By [iUID] ASC');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Wrm/Warehouse_Year_Periods.asmx/iWrm_Warehouse_Year_Periods_Sp_Qry";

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
                initPeriodFilter(response.d);
                jQuery('#loadPeriod').remove();
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#FilterByPeriod", "before");
            }
        });


}

function initPeriodFilter(result) {
    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#FilterByPeriod", "before");
        return;
    }
    $('#FilterByPeriod').html('');
    let periodfilter = '<optgroup id="optgroupperiodfilter" label="Periods List">\n';

    if (rows.iData.length === 0) {
        periodfilter += '<option value=""> No Data To Provide</option>\n';
    }

    for (z = 0; z < rows.iData.length; ++z) {
        let row = rows.iData[z];
        let iQID = row["iQID"];
        let iUID = row["iUID"];
        let PeriodName = row["Name"];
        periodfilter += '<option value="' + iQID + '">' + PeriodName + '</option>\n';
    }
    periodfilter += '</optgroup>';
    jQuery('#FilterByPeriod').append(periodfilter);
}

//filterProductCategoryQID
function filterProductCategoryCommands() {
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
    argument.push(''); //iQID
    argument.push(''); //CategoryQID
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('Order By [iUID] ASC');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Wrm/Product_Categories.asmx/iWrm_Product_Categories_Sp_Qry";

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
                initProductCategoryFilter(response.d);
                jQuery('#loadProductCategory').remove();
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#FilterByProductCategory", "before");
            }
        });


}

function initProductCategoryFilter(result) {

    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#FilterByProductCategory", "before");
        return;
    }

    let productCategoryoption = '<optgroup id="optgroupproductCategoryoptions" label="Product List">\n';

    if (rows.iData.length === 0) {
        productCategoryoption += '<option value=""> No Data To Provide</option>\n';
    }

    for (z = 0; z < rows.iData.length; ++z) {
        let row = rows.iData[z];
        let iQID = row["iQID"];
        let DescriptionPath = row["DescriptionPath"];
        let iUID = row["iUID"];
        productCategoryoption += '<option value="' + iQID + '">' + iUID + ' - ' + DescriptionPath + '</option>\n';
    }
    productCategoryoption += '</optgroup>';
    jQuery('#FilterByProductCategory').append(productCategoryoption);
}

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

//filterBatchQID
function Batch_Validation() {
    let ProductQID = jQuery('#FilterByProduct').val();
    $('#FilterByBatch').prop('disabled', false);
    jQuery('#loadBatch').add();
    filterBatchCommands(ProductQID);
}

function filterBatchCommands(ProductQID) {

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
    argument.push(''); //BatchQID
    argument.push(''); //SID
    argument.push(''); //BarCode
    argument.push(ProductQID); //ProductQID
    argument.push(''); //CopySID
    argument.push(''); //UomQID
    argument.push(''); //PackageQID
    argument.push(''); //ExtensionQID
    argument.push(''); //ValueQID
    argument.push(''); //WarehouseQID
    argument.push(''); //VendorQID
    argument.push(''); //CountryQID
    argument.push(''); //TransactionQID
    argument.push(''); //DetailID
    argument.push(''); //Top
    argument.push(''); //Where
    argument.push(''); //Keyword
    argument.push('Order By ExpiredDate ASC');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Wrm/Batch_Products.asmx/iWrm_Batch_Products_Sp_Qry";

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
                initBatchFilter(response.d);
                jQuery('#loadBatch').remove();
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#FilterByBatch", "before");
            }
        });


}

function initBatchFilter(result) {

    var rows = jQuery.parseJSON(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;


    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#FilterByBatch", "before");
        return;
    }
    $('#FilterByBatch').html('');
    $('#FilterByBatch').append('<option value="">Select Batch</option>');

    //let batchoption = '<optgroup id="optgroupbatchoptions" label="Batch List">\n';

    //if (rows.iData.length === 0) {
    //    batchoption += '<option value=""> No Data To Provide</option>\n';
    //}

    for (z = 0; z < rows.iData.length; ++z) {
        let row = rows.iData[z];
        let BatchQID = row.BatchQID;
        let SID = row.SID;

        let Lot = row.Lot;
        let ExpiredDate = row.ExpiredDate;
        let ExpiredDateSplit = ExpiredDate;
        let d = ExpiredDateSplit.split("-");
        let ExpiredDateNewForm = d[0] + '.' + d[1] + '.' + d[2];

        //let BatchQID_BatID = row.BatchQID_BatID;
        let BatchQID_iUID = row.BatchQID_iUID;
        let BatchQID_iVID = row.BatchQID_iVID;
        let batchoption = '<option value="' + BatchQID + ',' + SID + '">' + BatchQID_iUID + '-(' + BatchQID_iVID + ')-' + Lot + '-(' + ExpiredDateNewForm + ')' + '</option>\n';

        jQuery('#FilterByBatch').append(batchoption);

    }
    //batchoption += '</optgroup>';

}


//Qry
function LocalBalances_Qry() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    $("#LocalBalancesLoad").removeClass(["d-none"]);

    var cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);


    var argument = [];
    let YearQID = jQuery('#FilterByYear').val();
    argument.push(YearQID); //YearQID
    let PeriodQID = jQuery('#FilterByPeriod').val();
    argument.push(PeriodQID); //PeriodQID
    let WarehouseQID = jQuery('#FilterByWarehouse').val();
    argument.push(WarehouseQID); //WarehouseQID

    if (faltyValue(WarehouseQID)) {

        jQuery('#FilterByWarehouse').focus();
  //      return;
    }

    argument.push(''); //Method
    argument.push(''); //SID
    let ProductQID = jQuery('#FilterByProduct').val();
    argument.push(ProductQID); //ProductQID
    if (faltyValue(ProductQID)) {

        jQuery('#FilterByWarehouse').focus();
 //       return;
    }

    argument.push(''); //ExtensionQID
    argument.push(''); //ValueQID

    //if (jQuery('#FilterByBatch').val() !== '') {
    //    let Batch = jQuery('#FilterByBatch').val().split(",");
    //    let BatchQID = Batch[0];
    //    argument.push(BatchQID); //BatchQID

    //    let BatchSID = Batch[1];
    //    argument.push(BatchSID); //BatchSID
    //}
    //else {
    //    argument.push(''); //BatchQID
    //    argument.push(''); //BatchSID
    //}
    let batchNew = jQuery('#FilterByBatch').val();
    let batNew = batchNew.split(',', 2);
    let BatchQID = batNew[0];
    let BatchSID = batNew[1];

    if (faltyValue(BatchQID)) {
        argument.push('');//BatchQID
        argument.push('');//BatchSID
    }
    else {       
        argument.push(BatchQID);//BatchQID 
        argument.push(BatchSID);//BatchSID
    }

    argument.push(''); //RecentWarehouseQID
    argument.push(''); //RecentTransactionQID
    argument.push(''); //RecentSID
    argument.push('');//Top
    let where = '[IsClosed] = 1 AND [OnHand] <> 0';   
    argument.push(where);   
    argument.push('');//Keyword
    argument.push('ORDER BY  [DateTime] ASC, [WarehouseQID_iUID] ASC, [ProductQID_iUID] ASC');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Wrm/Balances_Local.asmx/iWrm_LocalBalances_Qry_BalanceCost";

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
                $("#LocalBalancesLoad").addClass(["d-none"]);
                AlertDissmissalText("Balance Costs Generated Successfully!", "Success", "#divLocalBalances-Grid", "before");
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

    $('#tableLocalBalances').dataTable({
        destroy: true,
        data: row,
        sort: false,
        scrollY: "450px",
        pageLength: 100,
        lengthMenu: [[100, 150, 200, -1], ['100', '150', '200', 'Show All']],
        columns: [
            { 'data': 'ToDate' },//1
            { 'data': 'ProductQID_iUID' },//2
            { 'data': 'ProductQID_Name' },//3
            { 'data': 'BatchSID_Lot' },//4
            { 'data': 'OpeningBalance' },//5
            { 'data': 'OpeningUnitCost' },//6
            { 'data': 'OpeningTotalCost' },//7
            { 'data': 'AddedQuantity' },//8
            { 'data': 'AddedTransactionCost' },//9
            { 'data': 'SubtractedQuantity' },//10
            { 'data': 'SubtractedTransactionCost' },//11
            { 'data': 'OverQuantity' },//12
            { 'data': 'OverTransactionCost' },//13
            { 'data': 'ShortageQuantity' },//14
            { 'data': 'ShortageTransactionCost' },//15
            { 'data': 'TransferInQuantity' },//16
            { 'data': 'TransferInCost' },//17
            { 'data': 'TransferOutQuantity' },//18
            { 'data': 'TransferOutTransactionCost' },//19
            { 'data': 'OnHand' },//20
            { 'data': 'OnHandCost' },//21
            { 'data': 'OnHandUnitCost' },//22
            { 'data': 'FamilyQID_Name' },//23
            { 'data': 'VendorQID_Name' },//24
            { 'data': 'CategoryQID_Description' }//25
        ],
        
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
                $('#FilterByBatch').prop('disabled', true);
                jQuery('#loadBatch').remove();
                filterYearsCommands();
                filterWarehouseCommands();
                filterProductCategoryCommands();
                filterProductCommands();
                //filterBatchCommands();
                //filterBatchProductCommands();              
           
                jQuery('#divShowProgress').remove();
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#loginform", "before");
                jQuery('#divShowProgress').remove();
            }
        });

}

