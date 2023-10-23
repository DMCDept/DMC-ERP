jQuery(window).ready(
    function () {
        InitTransaction_Salesmen();
    }
);

//Qry
function Transaction_Salesmen_Qry(Argu) {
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

    var Argus = Argu.split(',', 2);
    $('#inputhiddenRegister').val (Argus[0]);
    $('#inputhiddenTransaction').val (Argus[1]);
    let RegisterQID = Argus[0]
    let TransactionQID = Argus[1]

    argument.push(RegisterQID);//0


    argument.push(TransactionQID);//1
    let SalesmanQID = jQuery('#selectSalesmanQID').val();

    argument.push(SalesmanQID);//1
    argument.push('');//1
    argument.push('');//1
    argument.push('');//1

    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Pos/Transaction_Salesmen.asmx/POS_Transaction_Salesmen_Sp_Qry";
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
                ViewTransaction_Salesmen(response.d);

            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divTransaction_Salesmen", "before");
            }
        });


}

/*
function ShowTransaction_Salesmen(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;
    jQuery('#tbodyTransaction_Extra_Costs').html('');

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divTransaction_Extra_Costs", "before");
        return;
    }
    formLbl = "$('#FormLbl').text('Update');";


    var rownumber = 1;


    var rowdetails = '';
    for (c = 0; c < rows.iData.length; ++c) {

        var row = rows.iData[c];
        var WarehouseQID = row["WarehouseQID"];
        var WarehouseQID_Name = row["WarehouseQID_Name"];
        var TransactionQID = row["TransactionQID"];
        var TransactionQID_Description = row["TransactionQID_Description"];
        var SID = row["SID"];
       
        var ImpactQID_Name = row["ImpactQID_Name"];
        var Description = row["Description"];
        var IsConfirmed = row["IsConfirmed"];


        rowdetails += '<tr class="align-content-center" id="' + WarehouseQID + '-' + iQID + '-tr">';
        rowdetails += '<td class="text-nowrap text-center align-middle" scope="row">' + rownumber + '</td>';

        rowdetails += '<td class="align-middle" id ="' + WarehouseQID + '-' + iQID + '-iUIDField">' + iUID + '</td>';
        rowdetails += '<td class="align-middle" id ="' + WarehouseQID + '-' + iQID + '-DateTimeField">' + DateTime + '</td>';
        rowdetails += '<td class="align-middle" id ="' + WarehouseQID + '-' + iQID + '-ImpactWarehouseQID_NameField">' + ImpactWarehouseQID_Name + ' / ' + WarehouseQID_Name + '</td>';
        rowdetails += '<td class="align-middle" id ="' + WarehouseQID + '-' + iQID + '-ImpactQID_NameField">' + ImpactQID_Name + '</td>';
        rowdetails += '<td class="align-middle" id ="' + WarehouseQID + '-' + iQID + '-DescriptionField">' + Description + '</td>';
        rowdetails += '<td class="text-center">';
        //table row Controls
        rowdetails += '<a class="btn btn-info waves-effect waves-light btn-sm btn-circle m-2" name="' + WarehouseQID + ',' + iQID + '" onclick="Transaction_Extra_Costs_View(' + "'ViewCick'" + ', this.name);' + formLbl + '" data-toggle="modal" data-target=".bs-addDef-modal-lg"><i class="ti-pencil-alt"></i></a>';
        if (IsConfirmed === true || IsConfirmed === 'True')
            rowdetails += '<button class="btn btn-danger btn-sm waves-effect waves-light btn-circle m-2" disabled ><i class="ti-trash"></i></button>';
        else
            rowdetails += '<button id ="' + iQID + '-delbtn" class="btn btn-danger btn-sm waves-effect waves-light btn-circle m-2" data-toggle="modal" name="' + WarehouseQID + ',' + iQID + '" onclick="Transaction_Extra_Costs_View(' + "'DeleteCick'" + ', this.name);" data-target="#delDefModal" data-whatever="@mdo" type="button"><i class="ti-trash"></i></button>';
        rowdetails += '<a href="/Warehouses/Transaction_Extra_Costs_Print/' + WarehouseQID + '/' + iQID + '" target="_blank" class="btn btn-info waves-effect waves-light btn-sm btn-circle m-2"><i class="icon-printer"></i></a>';

        //end table row
        rowdetails += '</td>';

        rownumber++;
        rowdetails += '</tr>';
    }
    $('#tbodyTransaction_Extra_Costs').append(rowdetails);

}
*/

function Transaction_Salesmen_Insert() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    var cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);

    var RegisterQID = jQuery('#inputhiddenRegister').val();
    var TransactionQID = jQuery('#inputhiddenTransaction').val();

    var argument = [];

    argument.push(RegisterQID); //iQID 0
    argument.push(TransactionQID); //iQID 1

    let SalesmanQID = jQuery('#selectSalesmanQID').val();
    argument.push(SalesmanQID); //2

    let LineQID = jQuery('#selectLineQID').val();
    argument.push(LineQID); //3




    let ManagerQID = jQuery('#selectManagerQID').val();
    argument.push(ManagerQID);//4


    let Precntage = jQuery('#inputPrecntage').val();
    argument.push(Precntage); //6


    let CurrencyQID = jQuery('#selectCurrencyQID').val();
    argument.push(CurrencyQID); //5

    let Value = jQuery('#inputValue').val();
    argument.push(Value); //7



    let LocalValue = jQuery('#inputLocalValue').val();
    argument.push(LocalValue); //8


    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);

    var srv = "/iServices/Core/Pos/Transaction_Salesmen.asmx/POS_Transaction_Salesmen_Sp_Ins";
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
                alert('Inserted Successfully');
                Transaction_Salesmen_Qry();

            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divTransaction_Salesmen", "before");
            }
        }
    );

}



//isert or update 
//view
function ViewTransaction_Salesmen(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divSkillTypes", "before");
        return;
    }

    let stringRow = JSON.stringify(rows.iData[0]);
    let row = JSON.parse(stringRow);


    let RegisterQID = row["RegisterQID"];
    let TransactionQID = row["TransactionQID"];
    let SalesmanQID = row["SalesmanQID"];
    let SalesmanQID_Name = row["SalesmanQID_Name"];
    let LineQID = row["SalesmanQID_Name"];
    let LineQID_Name = row["LineQID_Name"];
    let ManagerQID = row["ManagerQID"];
    let ManagerQID_Name = row["ManagerQID_Name"];
    let Precntage = row["Precntage"]
    let CurrencyQID = row["CurrencyQID"];
    let CurrencyQID_Name = row["CurrencyQID_Name"];
    let Value = row["Value"];

    let LocalValue = row["LocalValue"];
    let UploadBy = row["UploadBy"];
    ///var Value = row["Value"];

    $('#inputhiddenRegister').val(RegisterQID);
    $('#inputhiddenTransaction').val(TransactionQID);
    if (SalesmanQID !== '') {
        jQuery('#optgroupSalesmanQIDoption').html('');
        jQuery('#optgroupSalesmanQIDoption').append('<option value="' + SalesmanQID + '">' + SalesmanQID_Name + '</option>');
        $('#selectSalesmanQID').val(SalesmanQID);
    }

    if (LineQID !== '') {
        jQuery('#optgroupLineQIDoption').html('');
        jQuery('#optgroupLineQIDoption').append('<option value="' + LineQID + '">' + LineQID_Name + '</option>');
        $('#selectLineQID').val(LineQID);
    }
    if (ManagerQID !== '') {
        jQuery('#optgroupManagerQIDoption').html('');
        jQuery('#optgroupManagerQIDoption').append('<option value="' + ManagerQID + '">' + ManagerQID_Name + '</option>');
        $('#selectManagerQID').val(ManagerQID);

        $('#inputPrecntage').val(Precntage);

    }
    if (CurrencyQID !== '') {
        jQuery('#optgroupCurrencyQIDoption').html('');
        jQuery('#optgroupCurrencyQIDoption').append('<option value="' + CurrencyQID + '">' + CurrencyQID_Name + '</option>');
        $('#selectUCurrencyQID').val(CurrencyQID);
    }

    $('#inputValue').val(Value);
    $('#inputLocalValue').val(LocalValue);








}

function Transaction_Salesmen_delete(iQID) {
    jQuery('#inputhiddeniQID').val(iQID);
}
function Transaction_Salesmen_Delete_confirm() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    var cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);

    let iQID = $('#inputhiddeniQID').val();
    var argument = [];

    argument.push(iQID);//iQID     
    argument.push('');//iDeleteRelatedData
    argument.push('');//iReference


    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);

    var srv = "/iServices/Core/Pos/Transaction_Salesmens.asmx/iPos_Transaction_Salesmens_Sp_Del";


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
                Transaction_Salesmen_Qry();
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divSkills", "before");
            }
        });
}

//clear
function cleardata() {
    $('#inputhiddeniQID').val('');

    //basictab    
    jQuery('#inputiUID').val('');
    jQuery('#inputName').val('');
    jQuery('#inputDescription').val('');
    jQuery('#selectAccountantQID').val('');
    jQuery('#selectCurrencyQID').val('');
    $("#checkboxIsActive").prop("checked", false);
    jQuery('#inputLevels').val('');
    jQuery('#inputSettings').val('');
    jQuery('#inputValidator').val('');




    $("#checkboxGenerateUID").prop("checked", false);

    //trackingtab
    jQuery('#labeliQID').text('');
    jQuery('#labeliAccountQID').text('');
    jQuery('#labeliEntry').text('');
    jQuery('#labeliEntryTime').text('');
    jQuery('#labeliEntrySystem').text('');
    jQuery('#labeliEntryDevice').text('');
    jQuery('#labeliModify').text('');
    jQuery('#labeliModifyTime').text('');
    jQuery('#labeliModifySystem').text('');
    jQuery('#labeliModifyDevice').text('');
}

//init
function InitTransaction_Salesmen() {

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
                TransactionsQRY();
                selectSalesmanCommands();

            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#loginform", "before");
                jQuery('#divShowProgress').remove();
            }
        });
}

function NewTransaction_Salesmens() {
    $('#FormLbl').text('Insert & Update');
    cleardata();
  

}

function TransactionsQRY() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    var cred;
    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);
    let iSID = jQuery('#inputiSID').val();

    var argument = [];

    argument.push('');//0
    argument.push('');//1
    argument.push('');//2
    argument.push('');//3
    argument.push('');//4
    argument.push('');//5
    argument.push('');//6
    argument.push('');//7
    argument.push('');//8
    argument.push('');//9
    argument.push('');//10
    argument.push('');//11
    argument.push('');//12
    argument.push('');//13
    argument.push('');//14
    argument.push('');//15
    argument.push('');//16
    argument.push('');//17
    argument.push('');//18
    argument.push('');//Top
    let where = '[iSID] = \'' + iSID + '\'';
    argument.push(where);//Where
    argument.push('');//Keyword
    argument.push('');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Pos/Transactions.asmx/POS_Transactions_Sp_Qry";
    //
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
                ResultTransactionQRY(response.d);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#selectTransactionQID", "after");
            }
        });

   


}

function ResultTransactionQRY(result)
{

    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#div-TransactionData", "before");
        return;
    }
    var row = rows.iData[0];
    var RegisterQID = row["RegisterQID"];
    var TransactionQID = row["TransactionQID"];
    let iVID = row["iVID"];
    let DateTime = row["DateTime"];
    let StoreQID_Name = row["StoreQID_Name"];
    let RegisterQID_Name = row["RegisterQID_Name"];
    let ReceiptQID_Name = row["ReceiptQID_Name"];
    let WarehouseQID_Name = row["WarehouseQID_Name"];
    let CashierQID_Name = row["CashierQID_Name"];
    let Total = row["Total"];
    let LocalItemTaxes = row["LocalItemTaxes"];
    let LocalItemTotal = row["LocalItemTotal"];

    ///var Value = row["Value"];

    $('#inputhiddenRegister').val(RegisterQID);
    $('#inputhiddenTransaction').val(TransactionQID);
    $('#inputiViD').val(iVID);
    $('#inputDateTime').val(DateTime);
    $('#inputStoreName').val(StoreQID_Name);
    $('#inputRegisterName').val(RegisterQID_Name);
    $('#inputReceiptName').val(ReceiptQID_Name);
    $('#inputWarehouseName').val(WarehouseQID_Name);
    $('#inputCashierName').val(CashierQID_Name);
    $('#inputTotal').val(Total);
    $('#inputLocalItemTaxes').val(LocalItemTaxes);
    $('#inputLocalItemTotal').val(LocalItemTotal);
    //$('#inputTransactionValue').text(Value);
    Transaction_Salesmen_Qry(RegisterQID + ',' + TransactionQID);

}
function selectSalesmanCommands(action) {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    $("#loadSalesmanQID").removeClass(["d-none"]);

    if (action !== 'load') {
        $("#loadSalesmanQID").addClass(["d-none"]);
        return;
    }

    var cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);

    var argument = [];
    argument.push('');//iQID
    argument.push('');//iQID
    argument.push('');//iQID
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('Order By Name ASC');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Pos/Salesmen.asmx/POS_Salesmen_Sp_Qry";
    //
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
                initSalesmanCommands(response.d);
                $("#loadSalesmanQID").addClass(["d-none"]);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#selectSalesmanQID", "after");
            }
        });


}

function initSalesmanCommands(result) {

    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;

    jQuery('#optgroupSalesmanQIDoption').html('');

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#selectSalesmanQID", "after");
        return;
    }


    if (rows.iData.length === 0) {
        jQuery('#optgroupSalesmanQIDoption').append('<option value="">No Data To Provide</option>');
        jQuery('#optgroupSalesmanQIDoption').append('<option value="load">Reload</option>');
        return;
    }

    let SalesmanQIDoption = '';
    for (z = 0; z < rows.iData.length; ++z) {
        let row = rows.iData[z];
        let iQID = row["iQID"];
        let Name = row["Name"];
        SalesmanQIDoption += '<option value="' + iQID + '">' + Name + '</option>\n';
    }
    jQuery('#optgroupSalesmanQIDoption').append(SalesmanQIDoption);
    $("#selectSalesmanQID").val('');
}



function selectLineCommands(action) {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    $("#loadLineQID").removeClass(["d-none"]);

    if (action !== 'load') {
        $("#loadLineQID").addClass(["d-none"]);
        return;
    }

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
    argument.push('Order By iUID ASC');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Pos/Sales_Lines.asmx/POS_Sales_Lines_Sp_Qry";
    //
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
                initLineCommands(response.d);
                $("#loadLineQID").addClass(["d-none"]);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#selectLineQID", "after");
            }
        });


}

function initLineCommands(result) {

    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;

    jQuery('#optgroupLineQIDoption').html('');

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#selectLineQID", "after");
        return;
    }


    if (rows.iData.length === 0) {
        jQuery('#optgroupLineQIDoption').append('<option value="">No Data To Provide</option>');
        jQuery('#optgroupLineQIDoption').append('<option value="load">Reload</option>');
        return;
    }

    let LineQIDoption = '';
    for (z = 0; z < rows.iData.length; ++z) {
        let row = rows.iData[z];
        let iQID = row["iQID"];
        let Description = row["Description"];
        LineQIDoption += '<option value="' + iQID + '">' + Description + '</option>\n';
    }
    jQuery('#optgroupLineQIDoption').append(LineQIDoption);
    $("#selectLineQID").val('');
}



function selectManagerCommands(action) {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    $("#loadManagerQID").removeClass(["d-none"]);

    if (action !== 'load') {
        $("#loadManagerQID").addClass(["d-none"]);
        return;
    }

    var cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);

    var argument = [];
    let SalesmanQID = jQuery('#selectSalesmanQID').val();

    argument.push('');//1
    argument.push('');//iQID
    argument.push('');//iQID
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('Order By Name ASC');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Pos/Salesmen.asmx/POS_Salesmen_Sp_Qry";
    //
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
                initManagerCommands(response.d);
                $("#loadManagerQID").addClass(["d-none"]);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#selectManagerQID", "after");
            }
        });


}

function initManagerCommands(result) {

    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;

    jQuery('#optgroupManagerQIDoption').html('');

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#selectManagerQID", "after");
        return;
    }


    if (rows.iData.length === 0) {
        jQuery('#optgroupManagerQIDoption').append('<option value="">No Data To Provide</option>');
        jQuery('#optgroupManagerQIDoption').append('<option value="load">Reload</option>');
        return;
    }

    let ManagerQIDoption = '';
    for (z = 0; z < rows.iData.length; ++z) {
        let row = rows.iData[z];
        let iQID = row["iQID"];
        let Name = row["Name"];
        ManagerQIDoption += '<option value="' + iQID + '">' + Name + '</option>\n';
    }
    jQuery('#optgroupManagerQIDoption').append(ManagerQIDoption);
    $("#selectManagerQID").val('');
}
function selectCurrencyCommands(action) {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    $("#loadCurrencyQID").removeClass(["d-none"]);

    if (action !== 'load') {
        $("#loadCurrencyQID").addClass(["d-none"]);
        return;
    }

    var cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);

    var argument = [];
    argument.push('');//iQID
    argument.push('');//CountryQID
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('Order By Name ASC');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Gld/Currencies.asmx/iBas_Currencies_Qry";
    //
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
                initCurrencyCommands(response.d);
                $("#loadCurrencyQID").addClass(["d-none"]);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#selectCurrencyQID", "after");
            }
        });


}

function initCurrencyCommands(result) {

    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;

    jQuery('#optgroupCurrencyQIDoption').html('');

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#selectCurrencyQID", "after");
        return;
    }


    if (rows.iData.length === 0) {
        jQuery('#optgroupCurrencyQIDoption').append('<option value="">No Data To Provide</option>');
        jQuery('#optgroupCurrencyQIDoption').append('<option value="load">Reload</option>');
        return;
    }

    let CurrencyQIDoption = '';
    for (z = 0; z < rows.iData.length; ++z) {
        let row = rows.iData[z];
        let iQID = row["iQID"];
        let Name = row["Name"];
        CurrencyQIDoption += '<option value="' + iQID + '">' + Name + '</option>\n';
    }
    jQuery('#optgroupCurrencyQIDoption').append(CurrencyQIDoption);
    $("#selectCurrencyQID").val('');
}
