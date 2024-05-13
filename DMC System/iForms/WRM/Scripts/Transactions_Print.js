

jQuery(window).ready(
    function () {

        InitTransactionsPrint();

    }
);

function TransactionsPrint_Qry() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    var Entrycred;

    Entrycred = jQuery('#inputhiddenCredential').val();

    Entrycred = JSON.parse(Entrycred);
    var arr = [];
    arr.push(Entrycred.h);
    arr.push(Entrycred.m);
    arr.push(Entrycred.u);

    var hashes = window.location.href;
    var argu = hashes.split('/');
    var WarehouseQID = argu[5];
    var iQID = argu[6];
    

    var argument = [];
    argument.push(WarehouseQID);//WarehouseQID 0
    argument.push(iQID);//iQID  1
    argument.push('');//RepQID  2
    argument.push('');//GranteeQID  3
    argument.push('');//ImpactWarehouseQID  4
    argument.push('');//ImpactQID  5
    argument.push('');//BatchQID  6
    argument.push('');//KeeperQID  7
    argument.push('');//ConfirmKeeperQID  8   
    argument.push('');//Top  9
    argument.push('');//Where  10
    argument.push('');//Keyword  11
    argument.push('');//Order  12

   // let CurrentKeeperQID = $('#inputhiddenKeeper').val();
    argument.push('');

    argument.push('GETDATE() between [FromDate] and [ToDate] and iAccountQID = \'C56CBFB8-80EA-470F-8F52-A5FBFE296DB6\'');//argumentyear
    argument.push('GETDATE() between[FromDate] and[ToDate] and iAccountQID = \'C56CBFB8-80EA-470F-8F52-A5FBFE296DB6\'');//argumentperiods


    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    let includeClosedTransactions = '';
        includeClosedTransactions = argu[7];
   
    var srv = "";
    if (includeClosedTransactions ==='false') {
        srv = "/iServices/Core/Wrm/Transactions.asmx/iWrm_Transactions_Sp_Qry";
    }
    else {
        srv = "/iServices/Core/Wrm/Transactions.asmx/iWrm_Transactions_Sp_Qry_Closed";
    }
    // ShowProgressSmall("#divtableTransactions");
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

                ShowTransactionsPrint(response.d);
                //Transactions_DetailPrint_Qry(WarehouseQID, iQID);
                Transaction_ProductPrint_Qry(WarehouseQID, iQID, includeClosedTransactions);
                Transaction_ProductPrint_Qry_Group(WarehouseQID, iQID, includeClosedTransactions);
                jQuery('#divShowProgress').remove();
            },
            error: function (response, status, err) {
                AlertDissmissalText(err.responseJSON.Message, "Danger", "#divPreloader", "after");
                jQuery('#divShowProgress').remove();
            }
        });
}

function ShowTransactionsPrint(result) {
    var rows = jQuery.parseJSON(result);


    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divPreloader", "after");
        return;
    }

    var row = rows.iData[0];

    var WarehouseQID = row.WarehouseQID;
    var iQID = row.iQID;
    var iUID = row.iUID;
    var Description = row.Description;
    var trDateTime = row.DateTime;
    var ReserveEndDateTime = row.ReserveEndDateTime;
    var RepQID = row.RepQID;
    var GranteeQID = row.GranteeQID;
    var ImpactWarehouseQID = row.ImpactWarehouseQID;
    var ImpactQID = row.ImpactQID;
    var Impact = row.Impact;
    var ExtraCost = row.ExtraCost;
    var UnitCost = row.UnitCost;
    var ChangeDateTime = row.ChangeDateTime;
    var BatchQID = row.BatchQID;
    var KeeperQID = row.KeeperQID;
    var IsConfirmed = row.IsConfirmed;
    var ConfirmKeeperQID = row.ConfirmKeeperQID;
    var IsDeleted = row.IsDeleted;
    var IsClosed = row.IsClosed;
    var iAccountQID = row.iAccountQID;

    var WarehouseQID_Name = row.WarehouseQID_Name;
    var ImpactWarehouseQID_Name = row.ImpactWarehouseQID_Name;
    var GranteeQID_Name = row.GranteeQID_Name;
    var BatchQID_Description = row.BatchQID_Description;
    var ImpactQID_Name = row.ImpactQID_Name;
    var KeeperQID_Note = row.KeeperQID_Note;
    var ConfirmKeeperQID_Note = row.ConfirmKeeperQID_Note;
    var RepQID_Name = row.RepQID_Name;
    var iAccountQID_Name = row.iAccountQID_Name;
    if (Impact === 'FU0') {
        $("#hidetransferwarehousetext").removeClass(["d-none"]);
        $("#hidetransferwarehouseimpacttext").removeClass(["d-none"]);
    }
    else {
        $("#hidetransferwarehousetext").addClass(["d-none"]);
        $("#hidetransferwarehouseimpacttext").addClass(["d-none"]);
    }   

    jQuery('#h3Compny').html(iAccountQID_Name);
    jQuery('#h3WarehouseQID_Name').html(WarehouseQID_Name);
    jQuery('#h4ImpactWarehouseQID_Name').html(ImpactWarehouseQID_Name);
    jQuery('#h4GranteeQID_Name').html(GranteeQID_Name);
    jQuery('#spanTransactionDescription').text(Description);

    jQuery('#pTrDateTime').html('<b> Date :</b>' + trDateTime);

    jQuery('#span_iUID').html(iUID);
    jQuery('#pImpactQID_Name').html(ImpactQID_Name);

    jQuery('#_pISConfirmed').addClass(["d-none"]);
    jQuery('#pISConfirmed').removeClass(["d-none"]);
    if (IsConfirmed === 'True' || IsConfirmed === 'true' || IsConfirmed === true) jQuery('#spanISConfirmed').removeClass(["d-none"]);
    else jQuery('#spanISUnconfirmed').removeClass(["d-none"]);
    //jQuery('#h4Keeper_Note').html(KeeperQID_Note);
    jQuery('#h4Keeper_Note').html(ConfirmKeeperQID_Note);
}


function Transaction_ProductPrint_Qry(WarehouseQID, TransactionQID, includeClosedTransactions) {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    var Entrycred;

    Entrycred = jQuery('#inputhiddenCredential').val();

    Entrycred = JSON.parse(Entrycred);
    var arr = [];
    arr.push(Entrycred.h);
    arr.push(Entrycred.m);
    arr.push(Entrycred.u);

    var argument = [];
    argument.push(WarehouseQID);//WarehouseQID
    argument.push(TransactionQID);//TransactionQID
    argument.push('');//SID
    argument.push('');//BarCode
    argument.push('');//ProductQID
    argument.push('');//KitQID
    argument.push('');//RootQID
    argument.push('');//CopySID
    argument.push('');//UomQID
    argument.push('');//PackageQID
    argument.push('');//ExtensionQID
    argument.push('');//ValueQID
    argument.push('');//BatchQID
    argument.push('');//BatchSID
    argument.push('');//RepQID
    argument.push('');//GranteeQID
    argument.push('');//ImpactWarehouseQID
    argument.push('');//ImpactQID
    argument.push('');//SourceSID
    argument.push('');//KeeperQID
    argument.push('');//ConfirmKeeperQID
    argument.push('');//Top
    argument.push('IsDeleted !=1 and SourceSID is null');//Where
    argument.push('');//Keyword
    argument.push('');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);


    var srv = "";
    if (includeClosedTransactions ==='false') {
        srv = "/iServices/Core/Wrm/Transaction_Products.asmx/iWrm_Transaction_Products_Sp_Qry";
    }
    else {
        srv = "/iServices/Core/Wrm/Transaction_Products.asmx/iWrm_Transaction_Products_Sp_Qry_Closed";
    }    $.ajax(
        {
            type: "POST",
            url: srv,
            data: datastr,
            contentType: "application/json; charset=utf-8",
            dataType: "json",
            //async: "true",
            //cache: "false",
            success: function (response) {

                ShowTransaction_ProductsPrint(response.d);
                jQuery('#divShowProgress').remove();
            },
            error: function (response, status, err) {
                AlertDissmissalText(err.responseJSON.Message, "Danger", "#divPreloader", "after");
                jQuery('#divShowProgress').remove();
            }
        });
}
function ShowTransaction_ProductsPrint(result) {
    var rows = jQuery.parseJSON(result);    
    var msg = rows.iMessage;
    var cls = rows.iClass;
   
    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divPreloader", "after");
        return;
    }


    var htmlrow = '';
    for (i = 0; i < rows.iData.length; ++i) {

        var row = rows.iData[i];
        var TransactionQID = row["TransactionQID"];
        var TransactionQID_iUID = row["TransactionQID_iUID"];
        var ProductQID = row["ProductQID"];
        var ProductQID_iUID = row["ProductQID_iUID"];
        var Quantity = row["Quantity"];
        var TotalQuantity = row["TotalQuantity"];
        var ProductQID_Name = row["ProductQID_Name"];     
        let BatchExpiredDate = row["BatchExpiredDate"];
        let ProductionDate = row["ProductionDate"];
        let BatchLot = row["BatchLot"];
        let BarCode = row["BarCode"];

        jQuery('#pTransactionQID').html('<b>iUID:</b>' + TransactionQID_iUID);

        jQuery('#pProductQID').html('<b>Product:</b>' + ProductQID_Name);

        htmlrow += '<tr>';
        htmlrow += '<td>' + (i + 1) + '</td>';
        htmlrow += '<td>' + `<div class="row">
               <div class="col-12">
                   <span>iUID: ${ProductQID_iUID}</span>
               </div>
                <div class="col-12">
                     <span>GTIN: ${BarCode}</span>
                </div>
            </div>` + '</td>';
        htmlrow += '<td>' + ProductQID_Name + '</td>';
        htmlrow += '<td>' + Quantity + '</td>';
        htmlrow += '<td>' + TotalQuantity + '</td>';
        htmlrow += '<td>' + BatchLot + '</td>';
        htmlrow += '<td>' +
            `<div class="row">
               <div class="col-12">
                   <span>EX: ${BatchExpiredDate}</span>
               </div>
                <div class="col-12">
                     <span>PD: ${ProductionDate}</span>
                </div>
            </div>`+ '</td>';
        htmlrow += '</tr>';

    }

    jQuery('#tbodyTransaction_ProductsPrint').html(htmlrow);

}


function Transaction_ProductPrint_Qry_Group(WarehouseQID, TransactionQID) {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    var Entrycred;

    Entrycred = jQuery('#inputhiddenCredential').val();

    Entrycred = JSON.parse(Entrycred);
    var arr = [];
    arr.push(Entrycred.h);
    arr.push(Entrycred.m);
    arr.push(Entrycred.u);

    //let argu = arg.split(';');
    //let WarehouseQID = argu[0];
    //let iQID = argu[1];

    var argument = [];
    argument.push(WarehouseQID);//WarehouseQID
    argument.push(TransactionQID);//TransactionQID
    argument.push('');//SID
    argument.push('');//BarCode
    argument.push('');//ProductQID
    argument.push('');//KitQID
    argument.push('');//RootQID
    argument.push('');//CopySID
    argument.push('');//UomQID
    argument.push('');//PackageQID
    argument.push('');//ExtensionQID
    argument.push('');//ValueQID
    argument.push('');//BatchQID
    argument.push('');//BatchSID
    argument.push('');//RepQID
    argument.push('');//GranteeQID
    argument.push('');//ImpactWarehouseQID
    argument.push('');//ImpactQID
    argument.push('');//SourceSID
    argument.push('');//KeeperQID
    argument.push('');//ConfirmKeeperQID
    argument.push('');//Top
    argument.push('IsDeleted !=1 and SourceSID is null');//Where
    argument.push('');//Keyword
    argument.push('');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Wrm/Transaction_Products.asmx/iWrm_Transaction_Products_Sp_Qry_Groups";
    //var srv = "/iServices/Core/Wrm/Transaction_Products.asmx/iWrm_Transaction_Products_Sp_Qry_View";
    //ShowProgressSmall("#divTransactions_detail");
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

                ShowTransaction_ProductsPrint_Group(response.d);
                jQuery('#divShowProgress').remove();
            },
            error: function (response, status, err) {
                AlertDissmissalText(err.responseJSON.Message, "Danger", "#divPreloader", "after");
                jQuery('#divShowProgress').remove();
            }
        });
}

function ShowTransaction_ProductsPrint_Group(result) {
    var rows = jQuery.parseJSON(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divPreloader", "after");
        return;
    }


    var htmlrow = '';
    for (i = 0; i < rows.iData.length; ++i) {

        var row = rows.iData[i];
        var TransactionQID = row["TransactionQID"];
        var TransactionQID_iUID = row["TransactionQID_iUID"];
        var ProductQID = row["ProductQID"];
        var ProductQID_iUID = row["ProductQID_iUID"];
        var Quantity = row["Quantity"];
        var TotalQuantity = row["TotalQuantity"];
        var ProductQID_Name = row["ProductQID_Name"];
        let BatchExpiredDate = row["BatchExpiredDate"];
        let BatchLot = row["BatchLot"];

        htmlrow += '<tr>';
        htmlrow += '<td>' + (i + 1) + '</td>';
        htmlrow += '<td>' + ProductQID_iUID + '</td>';
        htmlrow += '<td>' + ProductQID_Name + '</td>';
        htmlrow += '<td>' + TotalQuantity + '</td>';
        htmlrow += '</tr>';

    }

    jQuery('#tbodyTransaction_ProductsPrint_Group').html(htmlrow);

}


function InitTransactionsPrint() {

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
                TransactionsPrint_Qry();
                jQuery('#divShowProgress').remove();
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#loginform", "after");
                jQuery('#divShowProgress').remove();
            }
        });

}
