
jQuery(window).ready(
    function () {
        $("#FilterByItems").change(function () {
            let ItemQID = $('#FilterByItems  option:selected').val();//ItemQID    
            $("#FilterByItems").val(ItemQID);
            Price_Tiers_History_Qry();

        });
        $("#FilterByPriceTiers").change(function () {
            let PriceQID = $('#FilterByPriceTiers  option:selected').val();//PriceQID            
            $("#FilterByPriceTiers").val(PriceQID);
            Price_Tiers_History_Qry();
        });
        InitPrice_Tiers_History();
    }
);


/////upload///

//Attachment
let ArchiveFiles = [];

$('#archiveFiles').on('change', function () {

    $('#addFilesLbl').addClass('d-none');
    ArchiveFiles = Object.values($("#archiveFiles").get(0).files); //takes the file from the input box
    // Object.values($("#archiveFiles") ==== $(this) ///بيشاور على ال upload box
    let lbl = '';
    for (let i = 0; i < ArchiveFiles.length; i++) {
        let file = ArchiveFiles[i];
        //addNewFile(file);

        if (lbl !== '')
            lbl += ', ';

        lbl += file.name;
    }

    $('#archiveFilesLbl').html(`${lbl.substring(0, 60)}...`); 

});

function UploadSingleAttachment() {
    $("#Price_Tiers_HistoryLoad").removeClass(["d-none"]);

    var cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);


    let data = new FormData();
    data.append("H", cred.h); //0
    data.append("M", cred.m); //1
    data.append("U", cred.u); //2

    let ArchiveFiles = Object.values($("#archiveFiles").get(0).files);
    let n = ArchiveFiles.length;

    if (n.length === 0)
        return;
    for (var i = 0; i < n; i++) {
        data.append("UploadAttachment", ArchiveFiles[i]);
    }

    let datatest = data;
    let srv = "/iServices/Core/Pos/attatch.asmx/UploadAttachment";

    $.ajax(
        {
            type: "POST",
            url: srv,
            data: data,
            //contentType: "application/json; charset=utf-8",
            //dataType: "json",
            processData: false,
            contentType: false,
            //async: "true",
            //cache: "false",
            success: function (response) {
                alert("Attachments has been uploaded successfully.");
                var result = response.documentElement.innerHTML;
                var res = JSON.parse(result);
                var msg = res.iMessage;
                var cls = res.iClass;
                AlertDissmissalText(msg, cls, "#divPrice_Tiers_History", "before");
                Price_Tiers_History_Current_Qry();
                $("#Price_Tiers_HistoryLoad").addClass(["d-none"]);

            },
            failure: function (response) {
                var result = response.documentElement.innerHTML;
                var res = JSON.parse(result);
                var msg = res.iMessage;
                var cls = res.iClass;
                alert("Failed: " + response.d);
                AlertDissmissalText(msg, cls, "#divPrice_Tiers_History", "before");

            }
        });

}

//Insert

function NewPrice_Tiers_History() {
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

    let ItemQID = jQuery('#SelectItems').val();
    if (faltyValue(ItemQID))
        argument.push('');
    else
        argument.push(ItemQID);//ItemQID

    let PriceQID = jQuery('#SelectPrice_Tiers').val();
    if (faltyValue(PriceQID))
        argument.push('');
    else
        argument.push(PriceQID);//PriceQID

    let FromDateTime = $('#inputFromDateTime').val();
    if (faltyValue(FromDateTime))
        argument.push('');
    else
        argument.push(FromDateTime);//FromDateTime
    let ToDateTime = $('#inputToDateTime').val();
    if (faltyValue(ToDateTime))
        argument.push('');
    else
        argument.push(ToDateTime);//ToDateTime

    let BarCode = $('#SelectBarCode').val();
    if (faltyValue(BarCode))
        argument.push('');
    else
        argument.push(BarCode);//BarCode

    let UomQID = jQuery('#SelectUOM').val();
    if (faltyValue(UomQID))
        argument.push('');
    else
        argument.push(UomQID);//UomQID

    let PackageQID = jQuery('#SelectPackages').val();
    if (faltyValue(PackageQID))
        argument.push('');
    else
        argument.push(PackageQID);//PackageQID

    let ExtensionQID = jQuery('#SelectExtensions').val();
    if (faltyValue(ExtensionQID))
        argument.push('');
    else
        argument.push(ExtensionQID);//ExtensionQID

    let ValueQID = jQuery('#SelectExtension_Values').val();
    if (faltyValue(ValueQID))
        argument.push('');
    else
        argument.push(ValueQID);//ValueQID

    let CopyID = jQuery('#SelectItem_Copies').val();
    if (faltyValue(CopyID))
        argument.push('');
    else
        argument.push(CopyID);//CopyID

    let CurrencyQID = jQuery('#SelectCurrencies').val();
    if (faltyValue(CurrencyQID))
        argument.push('');
    else
        argument.push(CurrencyQID);//CurrencyQID

    let OldPrice = $('#inputOldPrice').val();
    if (faltyValue(OldPrice))
        argument.push('');
    else
        argument.push(OldPrice);//OldPrice

    let Price = $('#inputPrice').val();
    if (faltyValue(Price))
        argument.push('');
    else
        argument.push(Price);//Price

    let LocalPrice = $('#inputLocalPrice').val();
    if (faltyValue(LocalPrice))
        argument.push('');
    else
        argument.push(LocalPrice);//LocalPrice

    let MinimumPrice = $('#inputMinimumPrice').val();
    if (faltyValue(MinimumPrice))
        argument.push('');
    else
        argument.push(MinimumPrice);//MinimumPrice

    let MaximumPrice = $('#inputMaximumPrice').val();
    if (faltyValue(MaximumPrice))
        argument.push('');
    else
        argument.push(MaximumPrice);//MaximumPrice

    let MaximumDiscount = $('#inputMaximumDiscount').val();
    if (faltyValue(MaximumDiscount))
        argument.push('');
    else
        argument.push(MaximumDiscount);//MaximumDiscount



    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Pos/Price_Tiers_History.asmx/POS_Price_Tiers_History_Sp_Ins";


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
                ShowNewPrice_Tiers_History(response.d);
                var message = JSON.parse(response.d);
                AlertDissmissalText('Price Tiers History Successfully Added...', message.iClass, "#divPrice_Tiers_History", "before");
                clearForm();
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divPrice_Tiers_History", "before");
            }
        });
}

function ShowNewPrice_Tiers_History(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divPrice_Tiers_History", "before");
        return;
    }
    var row = rows.iData;

    let formLbl = "$('#FormLbl').text('View');";

    $('#tablePrice_Tiers_History').dataTable().fnAddData(row, true);
}

//Qry
function Price_Tiers_History_Current_Qry() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    $("#Price_Tiers_HistoryLoad").removeClass(["d-none"]);

    var cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);


    var argument = [];
    var ItemQID = $('#FilterByItems').val();
     if (faltyValue(ItemQID))
        argument.push('');
     else
        argument.push(ItemQID);//ItemQID

    var PriceQID = $('#FilterByPriceTiers').val();
    if (faltyValue(PriceQID))
        argument.push('');
     else
        argument.push(PriceQID);//PriceQID

    argument.push('');//FromDateTime
    argument.push('');//ToDateTime
    argument.push('');//BarCode
    argument.push('');//UomQID
    argument.push('');//PackageQID
    argument.push('');//ExtensionQID
    argument.push('');//ValueQID
    argument.push('');//CopyID
    argument.push('');//CurrencyQID
    argument.push('');//CurrentDate
    let top = 'Top 100';
    argument.push(top);//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('');//OrderBy

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);

    
    var srv =  "/iServices/Core/Pos/Price_Tiers_History.asmx/POS_Price_Tiers_History_Current_Sp_Qry";
    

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
                ShowPrice_Tires_History_Current(response.d);
                ShowPrice_Tiers_HistoryResults(response.d);
                $('#btnSave').addClass(['d-none']);
                stylebtns();
                $("#Price_Tiers_HistoryLoad").addClass(["d-none"]);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divPrice_Tiers_History", "before");
            }
        });

}

function Price_Tiers_History_Qry() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    $("#Price_Tiers_HistoryLoad").removeClass(["d-none"]);

    var cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);


    var argument = [];

    var ItemQID = $('#FilterByItems').val();
    if (faltyValue(ItemQID))
        argument.push('');
    else
        argument.push(ItemQID);//ItemQID

    var PriceQID = $('#FilterByPriceTiers').val();
    if (faltyValue(PriceQID))
        argument.push('');
    else
        argument.push(PriceQID);//PriceQID
    argument.push('');//FromDateTime
    argument.push('');//ToDateTime
    argument.push('');//BarCode
    argument.push('');//UomQID
    argument.push('');//PackageQID
    argument.push('');//ExtensionQID
    argument.push('');//ValueQID
    argument.push('');//CopyID
    argument.push('');//CurrencyQID
    let top = 'Top 100';
    argument.push(top);//Top
    //argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('');//OrderBy

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);


    var srv = "/iServices/Core/Pos/Price_Tiers_History.asmx/POS_Price_Tiers_History_Sp_Qry";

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
                ShowPrice_Tires_History(response.d);
                ShowPrice_Tiers_HistoryResults(response.d);
                $('#btnSave').addClass(['d-none']);
                stylebtns();
                $("#Price_Tiers_HistoryLoad").addClass(["d-none"]);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divPrice_Tiers_History", "before");
            }
        });

}

function ShowPrice_Tires_History(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divPrice_Tiers_History", "before");
        return;
    }
    let formLbl = "$('#FormLbl').text('View');";

   
    var row = rows.iData;
    $('#tablePrice_Tiers_History').dataTable({
        destroy: true,
        data: row,
        sort: false,
        scrollY: "450px",
        pageLength: 100,
        lengthMenu: [[100, 150, 200, -1], ['100', '150', '200', 'Show All']],
        ServerSide: true, 
        columns: [           
            { 'data': 'Item_iUID' },  //0
            { 'data': 'ItemQID_Name' },  //1
            { 'data': 'Price_iUID' },    //2
            { 'data': 'PriceQID_Description' }, //3
            { 'data': 'FromDateTime' }, //4
            { 'data': 'ToDateTime' },   //5 
            { 'data': 'CurrencyQID_Name' }, //6
            { 'data': 'OldPrice' }, //7
            { 'data': 'Price' },       //8
            { 'data': 'LocalPrice' },   //9
            { 'data': 'MinimumPrice' }, //10
            { 'data': 'MaximumPrice' }, //11
            { 'data': 'MaximumDiscount' },  //12        
            {
                title: 'View',
                wrap: true,
                editField: "ItemQID", editField: "PriceQID", editField: "FromDateTime", editField: "ToDateTime",
                "render": function (data, type, row) {
                    return '<a class="btn btn-info waves-effect waves-light btn-sm btn-circle m-2" name="' + row.ItemQID + ';' + row.PriceQID + ';' + row.FromDateTime + ';' + row.ToDateTime + '" onclick="Price_Tiers_HistoryView(this.name);' + formLbl + '" data-toggle="modal" data-target=".bs-addDef-modal-lg"><i class="ti-pencil-alt"></i></a>'
                }
            },        
        ],

        dom: 'Bfrtip',
        buttons: [
            { extend: 'copy', footer: true },
            { extend: 'excel', footer: true },
            { extend: 'csv', footer: true },           
            { extend: 'pdf', footer: true },
            { extend: 'print', footer: true },
            { extend: 'pageLength', footer: true } 
        ]
    });
}

function ShowPrice_Tires_History_Current(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divPrice_Tiers_History", "before");
        return;
    }
    let formLbl = "$('#FormLbl').text('View');";


    var row = rows.iData;
    $('#tablePrice_Tiers_History').dataTable({
        destroy: true,
        data: row,
        sort: false,
        scrollY: "450px",
        pageLength: 100,
        lengthMenu: [[100, 150, 200, -1], ['100', '150', '200', 'Show All']],
        ServerSide: true,
        columns: [
            { 'data': 'Item_iUID' },  //0
            { 'data': 'ItemQID_Name' },  //1
            { 'data': 'Price_iUID' },    //2
            { 'data': 'PriceQID_Description' }, //3
            { 'data': 'FromDateTime' }, //4
            { 'data': 'ToDateTime' },   //5 
            { 'data': 'CurrencyQID_Name' }, //6
            { 'data': 'OldPrice' }, //7
            { 'data': 'Price' },       //8
            { 'data': 'LocalPrice' },   //9
            { 'data': 'MinimumPrice' }, //10
            { 'data': 'MaximumPrice' }, //11
            { 'data': 'MaximumDiscount' },  //12        
            {
                title: 'Show History',
                wrap: true,
                editField: "ItemQID", editField: "PriceQID", editField: "FromDateTime", editField: "ToDateTime",
                "render": function (data, type, row) {
                    return '<a class="btn btn-success waves-effect waves-light btn-sm btn-circle m-2" name="' + row.ItemQID + ';' + row.PriceQID +'" onclick="Price_Tiers_HistoryCurrentView(this.name);"><i class="icon-book-open"></i></a>'
                }
            },
            //{
            //    title: 'View',
            //    wrap: true,
            //    editField: "ItemQID", editField: "PriceQID", editField: "FromDateTime", editField: "ToDateTime",
            //    "render": function (data, type, row) {
            //        return '<a class="btn btn-info waves-effect waves-light btn-sm btn-circle m-2" name="' + row.ItemQID + ';' + row.PriceQID + ';' + row.FromDateTime + ';' + row.ToDateTime + '" onclick="Price_Tiers_HistoryCurrentView(this.name);' + formLbl + '" data-toggle="modal" data-target=".bs-addDef-modal-lg"><i class="ti-pencil-alt"></i></a>'
            //    }
            //},
        ],

        dom: 'Bfrtip',
        buttons: [
            { extend: 'copy', footer: true },
            { extend: 'excel', footer: true },
            { extend: 'csv', footer: true },
            { extend: 'pdf', footer: true },
            { extend: 'print', footer: true },
            { extend: 'pageLength', footer: true }
        ]
    });
}

//View
function Price_Tiers_HistoryView(args) {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    $("#Price_Tiers_HistoryLoad").removeClass(["d-none"]);

    var cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);

    let arg = args.split(';');
    let ItemQID = arg[0];
    let PriceQID = arg[1];
    let FromDateTime = arg[2];
    let ToDateTime = arg[3];

    var argument = [];

    argument.push(ItemQID);//ItemQID
    argument.push(PriceQID);//PriceQID
    argument.push(FromDateTime);//FromDateTime
    argument.push(ToDateTime);//ToDateTime
    argument.push('');//BarCode
    argument.push('');//UomQID
    argument.push('');//PackageQID
    argument.push('');//ExtensionQID
    argument.push('');//ValueQID
    argument.push('');//CopyID
    argument.push('');//CurrencyQID
    let top = 'Top 100';
    argument.push(top);//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('');//OrderBy

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);


    var srv = "/iServices/Core/Pos/Price_Tiers_History.asmx/POS_Price_Tiers_History_Sp_Qry";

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
                ViewPrice_Tiers_History(response.d);
                ViewSelectCommands(response.d);
                stylebtns();
                $("#Price_Tiers_HistoryLoad").addClass(["d-none"]);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divPrice_Tiers_History", "before");
            }
        });

}

function Price_Tiers_HistoryCurrentView(args) {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    $("#Price_Tiers_HistoryLoad").removeClass(["d-none"]);

    var cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);

    let arg = args.split(';');
    let ItemQID = arg[0];
    let PriceQID = arg[1];

    var argument = [];

    argument.push(ItemQID);//ItemQID
    argument.push(PriceQID);//PriceQID
    argument.push('');//FromDateTime
    argument.push('');//ToDateTime
    argument.push('');//BarCode
    argument.push('');//UomQID
    argument.push('');//PackageQID
    argument.push('');//ExtensionQID
    argument.push('');//ValueQID
    argument.push('');//CopyID
    argument.push('');//CurrencyQID
    let top = 'Top 100';
    argument.push(top);//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('');//OrderBy

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);


    var srv = "/iServices/Core/Pos/Price_Tiers_History.asmx/POS_Price_Tiers_History_Sp_Qry";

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
                ShowPrice_Tires_History(response.d);
                ShowPrice_Tiers_HistoryResults(response.d);
                $('#btnSave').addClass(['d-none']);
                stylebtns();
                $("#Price_Tiers_HistoryLoad").addClass(["d-none"]);
                //ViewPrice_Tiers_History(response.d);
                //ViewSelectCommands(response.d);
                //stylebtns();
                //$("#Price_Tiers_HistoryLoad").addClass(["d-none"]);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divPrice_Tiers_History", "before");
            }
        });

}

function ViewPrice_Tiers_History(result) {

    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divPrice_Tiers_History", "before");
        return;
    }

    let stringRow = JSON.stringify(rows.iData[0]);
    let row = JSON.parse(stringRow);


    var ItemQID = row["ItemQID"];
    var PriceQID = row["PriceQID"];
    var FromDateTime = row["FromDateTime"];
    var ToDateTime = row["ToDateTime"];
    var BarCode = row["BarCode"];
    var UomQID = row["UomQID"];
    var PackageQID = row["PackageQID"];
    var ExtensionQID = row["ExtensionQID"];
    var ValueQID = row["ValueQID"];
    var CopyID = row["CopyID"];
    var CurrencyQID = row["CurrencyQID"];
    var OldPrice = row["OldPrice"];
    var Price = row["Price"];
    var LocalPrice = row["LocalPrice"];
    var MinimumPrice = row["MinimumPrice"];
    var MaximumPrice = row["MaximumPrice"];
    var MaximumDiscount = row["MaximumDiscount"];
    var iAccountQID_Name = row["iAccountQID_Name"];
    var Price_iUID = row["Price_iUID"];
    var PriceQID_Description = row["PriceQID_Description"];
    var BarCode_BarCode = row["BarCode_BarCode"];
    var CurrencyQID_Name = row["CurrencyQID_Name"];
    var ValueQID_Name = row["ValueQID_Name"];
    var ExtensionQID_Name = row["ExtensionQID_Name"];
    var CopyID_OriginNumber = row["CopyID_OriginNumber"];
    var ValueQID_iEntryTime = row["ValueQID_iEntryTime"];
    var PackageQID_iEntryTime = row["PackageQID_iEntryTime"];
    var UomQID_iEntryTime = row["UomQID_iEntryTime"];
    var ItemQID_Name = row["ItemQID_Name"];
    var Item_iUID = row["Item_iUID"];
    var PackageQID_Name = row["PackageQID_Name"];
    var UomQID_Name = row["UomQID_Name"];

    let iAccountQID = row["iAccountQID"];
    let iEntry = row["iEntry"];
    let iEntryTime = row["iEntryTime"];
    let iEntrySystem = row["iEntrySystem"];
    let iEntryDevice = row["iEntryDevice"];
    let iModify = row["iModify"];
    let iModifyTime = row["iModifyTime"];
    let iModifySystem = row["iModifySystem"];
    let iModifyDevice = row["iModifyDevice"];


    $('#hiddeninputiAccountQID').val(iAccountQID); //iAccountQID
    $('#inputhiddenItemQID_Name').val(ItemQID_Name);
    $('#inputhiddenItem_iUID').val(Item_iUID);
    $('#inputhiddenPrice_iUID').val(Price_iUID);
    $('#inputhiddenPriceQID_Description').val(PriceQID_Description);
    $('#inputhiddenBarCode_BarCode').val(BarCode_BarCode);
    $('#inputhiddenCurrencyQID_Name').val(CurrencyQID_Name);
    $('#inputhiddenCopyID_OriginNumber').val(CopyID_OriginNumber);
    $('#inputhiddenExtensionQID_Name').val(ExtensionQID_Name);
    $('#inputhiddenValueQID_Name').val(ValueQID_Name);
    $('#inputhiddenValueQID_iEntryTime').val(ValueQID_iEntryTime);
    $('#inputhiddenPackageQID_Name').val(PackageQID_Name);
    $('#inputhiddenPackageQID_iEntryTime').val(PackageQID_iEntryTime);
    $('#inputhiddenUomQID_Name').val(UomQID_Name);
    $('#inputhiddenUomQID_iEntryTime').val(UomQID_iEntryTime);

    let standardDiv = jQuery('#DataTabStandard');


    //basictab    

    var ArgusFromTime = FromDateTime.split(' ', 2);
    let From_Date = ArgusFromTime[0];
    let From_Time = ArgusFromTime[1];

    jQuery('#inputFromDateTime').val(From_Date);
    $("#inputFromDateTime").on('dp.change', function (e) {
        $(this).val(From_Date);
    });

    var ArgusToTime = ToDateTime.split(' ', 2);
    let To_Date = ArgusToTime[0];
    let To_Time = ArgusToTime[1];

    jQuery('#inputToDateTime').val(To_Date);
    $("#inputToDateTime").on('dp.change', function (e) {
        $(this).val(To_Date);
    });

    jQuery('#inputOldPrice').val(OldPrice); //OldPrice
    jQuery('#inputPrice').val(Price); //Price
    jQuery('#inputLocalPrice').val(LocalPrice); //LocalPrice
    jQuery('#inputMinimumPrice').val(MinimumPrice); //MinimumPrice
    jQuery('#inputMaximumPrice').val(MaximumPrice); //MaximumPrice
    jQuery('#inputMaximumDiscount').val(MaximumDiscount); //MaximumDiscount
   

    //systemtab

    jQuery('#labelItemQID').text(ItemQID);
    jQuery('#labelPriceQID').text(PriceQID);
    jQuery('#labelBarCode').text(BarCode);
    jQuery('#labelUomQID').text(UomQID);
    jQuery('#labelPackageQID').text(PackageQID);
    jQuery('#labelExtensionQID').text(ExtensionQID);
    jQuery('#labelValueQID').text(ValueQID);
    jQuery('#labelCopyID').text(CopyID);
    jQuery('#labelCurrencyQID').text(CurrencyQID);


    //trackingtab
    jQuery('#labeliAccountQID').text(iAccountQID);
    jQuery('#labeliEntry').text(iEntry);
    jQuery('#labeliEntryTime').text(iEntryTime);
    jQuery('#labeliEntrySystem').text(iEntrySystem);
    jQuery('#labeliEntryDevice').text(iEntryDevice);
    jQuery('#labeliModify').text(iModify);
    jQuery('#labeliModifyTime').text(iModifyTime);
    jQuery('#labeliModifySystem').text(iModifySystem);
    jQuery('#labeliModifyDevice').text(iModifyDevice);
}

function ViewSelectCommands(result) {

    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divPrice_Tiers_History", "before");
        return;
    }

    let stringRow = JSON.stringify(rows.iData[0]);
    let row = JSON.parse(stringRow);

    var ItemQID = row["ItemQID"];
    var PriceQID = row["PriceQID"];
    var BarCode = row["BarCode"];
    var UomQID = row["UomQID"];
    var PackageQID = row["PackageQID"];
    var ExtensionQID = row["ExtensionQID"];
    var ValueQID = row["ValueQID"];
    var CopyID = row["CopyID"];
    var CurrencyQID = row["CurrencyQID"];

    var PriceQID_Description = row["PriceQID_Description"];
    var Price_iUID = row["Price_iUID"];
    var BarCode_BarCode = row["BarCode_BarCode"];
    var CurrencyQID_Name = row["CurrencyQID_Name"];
    var ValueQID_Name = row["ValueQID_Name"];
    var ExtensionQID_Name = row["ExtensionQID_Name"];
    var CopyID_OriginNumber = row["CopyID_OriginNumber"];
    var ItemQID_Name = row["ItemQID_Name"];
    var Item_iUID = row["Item_iUID"];
    var PackageQID_Name = row["PackageQID_Name"];
    var UomQID_Name = row["UomQID_Name"];

    //ItemQID
    let ItemQIDoption = '<option id="optgroupSelectItemsoptions" value="' + ItemQID + '"  disapled>' + ItemQID_Name + '</option>\n';
    jQuery('#SelectItems').append(ItemQIDoption);
    jQuery('#SelectItems').val(ItemQID);
    $("#SelectItems").select2().on('select2:select', function (evt) {
        $(this).attr("title", $(this).val());
    });

    //PriceQID
    let PriceQIDoption = '<option id="optgroupSelectPrice_Tiersoptions" value="' + PriceQID + '"  disapled>' + PriceQID_Description + '</option>\n';
    jQuery('#SelectPrice_Tiers').append(PriceQIDoption);
    jQuery('#SelectPrice_Tiers').val(PriceQID);
    $("#SelectPrice_Tiers").select2().on('select2:select', function (evt) {
        $(this).attr("title", $(this).val());
    });

    //UomQID
    let UomQIDoption = '<option id="optgroupSelectUOMoptions" value="' + UomQID + '"  disapled>' + UomQID_Name + '</option>\n';
    jQuery('#SelectUOM').append(UomQIDoption);
    jQuery('#SelectUOM').val(UomQID);
    $("#SelectUOM").select2().on('select2:select', function (evt) {
        $(this).attr("title", $(this).val());
    });

    //PackageQID
    let PackageQIDoption = '<option id="optgroupSelectPackagesoptions" value="' + PackageQID + '"  disapled>' + PackageQID_Name + '</option>\n';
    jQuery('#SelectPackages').append(PackageQIDoption);
    jQuery('#SelectPackages').val(PackageQID);
    $("#SelectPackages").select2().on('select2:select', function (evt) {
        $(this).attr("title", $(this).val());
    });

    //ExtensionQID
    let ExtensionQIDoption = '<option id="optgroupSelectExtensionsoptions" value="' + ExtensionQID + '"  disapled>' + ExtensionQID_Name + '</option>\n';
    jQuery('#SelectExtensions').append(ExtensionQIDoption);
    jQuery('#SelectExtensions').val(ExtensionQID);
    $("#SelectExtensions").select2().on('select2:select', function (evt) {
        $(this).attr("title", $(this).val());
    });

    //ValueQID
    let ValueQIDoption = '<option id="optgroupSelectExtension_Valuesoptions" value="' + ValueQID + '"  disapled>' + ValueQID_Name + '</option>\n';
    jQuery('#SelectExtension_Values').append(ValueQIDoption);
    jQuery('#SelectExtension_Values').val(ValueQID);
    $("#SelectExtension_Values").select2().on('select2:select', function (evt) {
        $(this).attr("title", $(this).val());
    });

    //CopyID
    let CopyIDoption = '<option id="optgroupSelectItem_Copiesoptions" value="' + CopyID + '"  disapled>' + CopyID_OriginNumber + '</option>\n';
    jQuery('#SelectItem_Copies').append(CopyIDoption);
    jQuery('#SelectItem_Copies').val(CopyID);
    $("#SelectItem_Copies").select2().on('select2:select', function (evt) {
        $(this).attr("title", $(this).val());
    });

    //CurrencyQID
    let CurrencyQIDoption = '<option id="optgroupSelectCurrenciesoptions" value="' + CurrencyQID + '"  disapled>' + CurrencyQID_Name + '</option>\n';
    jQuery('#SelectCurrencies').append(CurrencyQIDoption);
    jQuery('#SelectCurrencies').val(CurrencyQID);
    $("#SelectCurrencies").select2().on('select2:select', function (evt) {
        $(this).attr("title", $(this).val());
    });

    //BarCode
    let BarCodeoption = '<option id="optgroupSelectBarCodeoptions" value="' + BarCode + '"  disapled>' + BarCode_BarCode + '</option>\n';
    jQuery('#SelectBarCode').append(BarCodeoption);
    jQuery('#SelectBarCode').val(BarCode);
    $("#SelectBarCode").select2().on('select2:select', function (evt) {
        $(this).attr("title", $(this).val());
    });
}

function ShowPrice_Tiers_HistoryResults(result) {


    var rows = JSON.parse(result);

    var TotalRecord = jQuery('#btnTotalRecordsNo').html();
    jQuery('#btnTotalRecordsNo').html('');
    var Records = jQuery('#btnRecordsNo').html();
    jQuery('#btnRecordsNo').html('');
    var Result = jQuery('#btnResultOfRecords').html();
    jQuery('#btnResultOfRecords').html('');

    var msg = rows.iMessage;
    var cls = rows.iClass;


    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divPrice_Tiers_History", "before");
        return;
    }

    var tRecordsNo = rows.TotalRecordsNo;
    var tRecords = rows.RecordsNo;
    var tResult = rows.ResultOfRecords;


    $('#btnTotalRecordsNo').append(tRecordsNo);
    $('#btnRecordsNo').append(tRecords);
    $('#btnResultOfRecords').append(tResult);

}

//stylebtns
function stylebtns() {
    $(".table-responsive .dt-button").addClass(["btn"]);
    $(".table-responsive .dt-button").addClass(["btn-info"]);
}

//clear 
function clear_Qry() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    $("#Price_Tiers_HistoryLoad").removeClass(["d-none"]);

    var cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);


    var argument = [];

    argument.push('');//ItemQID
    argument.push('');//PriceQID
    argument.push('');//FromDateTime
    argument.push('');//ToDateTime
    argument.push('');//BarCode
    argument.push('');//UomQID
    argument.push('');//PackageQID
    argument.push('');//ExtensionQID
    argument.push('');//ValueQID
    argument.push('');//CopyID
    argument.push('');//CurrencyQID
    argument.push('');//CurrentDate
    let top = 'Top 100';
    argument.push(top);//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('');//OrderBy

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);


    var srv = "/iServices/Core/Pos/Price_Tiers_History.asmx/POS_Price_Tiers_History_Current_Sp_Qry";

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
                ShowPrice_Tires_History_Current(response.d);
                ShowPrice_Tiers_HistoryResults(response.d);
                $('#btnSave').addClass(['d-none']);
                stylebtns();
                $('#FilterByItems').val(''); //FilterByItems
                $("#FilterByItems").select2().on('select2:select', function (evt) {
                    $(this).attr("title", $(this).val());
                });
                $("#optgroupItemsfilteroptions").remove();


                $('#FilterByPriceTiers').val(''); //FilterByPriceTiers
                $("#FilterByPriceTiers").select2().on('select2:select', function (evt) {
                    $(this).attr("title", $(this).val());
                });
                $("#optgroupPrice_Tiersfilteroptions").remove();
                $("#Price_Tiers_HistoryLoad").addClass(["d-none"]);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divPrice_Tiers_History", "before");
            }
        });
}

function showSaveBtn() {
    $('#btnSave').removeClass(['d-none']);
}
function  clearForm() {
    $('#inputhiddeniQID').val('');

    //basictab    
    $('#SelectItems').val(''); //ItemQID
    $("#SelectItems").select2().on('select2:select', function (evt) {
        $(this).attr("title", $(this).val());
    });
    $("#optgroupSelectItemsoptions").remove();

    $('#SelectPrice_Tiers').val(''); //PriceQID
    $("#SelectPrice_Tiers").select2().on('select2:select', function (evt) {
        $(this).attr("title", $(this).val());
    });
    $("#optgroupSelectPrice_Tiersoptions").remove();

    $('#inputFromDateTime').val(''); //FromDateTime
    $('#inputToDateTime').val(''); //ToDateTime

    $('#SelectBarCode').val(''); //BarCode
    $("#SelectBarCode").select2().on('select2:select', function (evt) {
        $(this).attr("title", $(this).val());
    });
    $("#optgroupSelectBarCodeoptions").remove();

    $('#SelectUOM').val(''); //UomQID
    $("#SelectUOM").select2().on('select2:select', function (evt) {
        $(this).attr("title", $(this).val());
    });
    $("#optgroupSelectUOMoptions").remove();

    $('#SelectPackages').val(''); //PackageQID
    $("#SelectPackages").select2().on('select2:select', function (evt) {
        $(this).attr("title", $(this).val());
    });
    $("#optgroupSelectPackagesoptions").remove();

    $('#SelectExtensions').val(''); //ExtensionQID
    $("#SelectExtensions").select2().on('select2:select', function (evt) {
        $(this).attr("title", $(this).val());
    });
    $("#optgroupSelectExtensionsoptions").remove();

    $('#SelectExtension_Values').val(''); //ValueQID
    $("#SelectExtension_Values").select2().on('select2:select', function (evt) {
        $(this).attr("title", $(this).val());
    });
    $("#optgroupSelectExtension_Valuesoptions").remove();


    $('#SelectItem_Copies').val(''); //CopyID
    $("#SelectItem_Copies").select2().on('select2:select', function (evt) {
        $(this).attr("title", $(this).val());
    });
    $("#optgroupSelectItem_Copiesoptions").remove();

    $('#SelectCurrencies').val(''); //CurrencyQID
    $("#SelectCurrencies").select2().on('select2:select', function (evt) {
        $(this).attr("title", $(this).val());
    });
    $("#optgroupSelectCurrenciesoptions").remove();

    $('#inputOldPrice').val(''); //OldPrice
    $('#inputPrice').val(''); //Price
    $('#inputLocalPrice').val(''); //LocalPrice
    $('#inputMinimumPrice').val(''); //MinimumPrice
    $('#inputMaximumPrice').val(''); //MaximumPrice
    $('#inputMaximumDiscount').val(''); //MaximumDiscount

    //trackingtab
    $('#labeliQID').text('');
    $('#labeliAccountQID').text('');
    $('#labeliEntry').text('');
    $('#labeliEntryTime').text('');
    $('#labeliEntrySystem').text('');
    $('#labeliEntryDevice').text('');
    $('#labeliModify').text('');
    $('#labeliModifyTime').text('');
    $('#labeliModifySystem').text('');
    $('#labeliModifyDevice').text('');
}

//init
function InitPrice_Tiers_History() {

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
                jQuery('#divShowProgress').remove();
                //Price_Tiers_History_Qry();
                Price_Tiers_History_Current_Qry();
                FilterByItemsCommands();
                FilterByPriceTiersCommands();
                $('#btnSave').addClass(['d-none']);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#loginform", "before");
                jQuery('#divShowProgress').remove();
            }
        });

}