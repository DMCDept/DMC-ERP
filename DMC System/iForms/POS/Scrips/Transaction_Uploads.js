jQuery(window).ready(
    function () {
        InitTransaction_Upload();
    }
);

//Qry
function Transaction_Upload_Qry(Argu) {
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
    argument.push('');//1

    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Pos/Transaction_Upload.asmx/POS_Transaction_Upload_Sp_Qry";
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
                ViewTransaction_Upload(response.d);

            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divTransaction_Upload", "before");
            }
        });


}

/*
function ShowTransaction_Upload(result) {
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

function Transaction_Upload_Insert() {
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

    let iSID = jQuery('#inputiSID').val();
    argument.push(iSID); //2

    let iViD = jQuery('#inputiViD').val();
    argument.push(iViD); //3




    let DateTimes = jQuery('#inputDateTimes').val();
    argument.push(DateTimes);//4

    let UploadBy = jQuery('#selectUploadByQID').val();
    argument.push(UploadBy); //5

    let UPAID = jQuery('#inputUPAID').val();
    argument.push(UPAID); //6

    let Contract = jQuery('#inputContract').val();
    argument.push(Contract); //7



    let DocumentType = jQuery('#inputDocumentType').val();
    argument.push(DocumentType); //8


    let DeliveryPriceType = jQuery('#inputDeliveryPriceType').val();
    argument.push(DeliveryPriceType); //9

    let ReconicleNumber = jQuery('#inputReconicleNumber').val();
    argument.push(ReconicleNumber); //10

    let GPCode = jQuery('#inputGPCode').val();
    argument.push(GPCode); //11 

    let Notes = jQuery('#textareaNotes').val();
    argument.push(Notes); //11


    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    if (Notes === '') {
        srv = "/iServices/Core/Pos/Transaction_Upload.asmx/POS_Transaction_Upload_Sp_Ins";
    }
    else {
        srv = "/iServices/Core/Pos/Transaction_Upload.asmx/iPos_Transaction_Upload_Sp_Upd";
    }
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
                Transaction_Upload_Qry();
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divTransaction_Upload", "before");
            }
        }
    );

}



//isert or update 
//view
function ViewTransaction_Upload(result) {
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
    let SID= row["SID"]
    let iSID = row["iSID"];
    let iVID = row["iVID"];

    let DateTime = row["DateTime"];
    let UploadBy = row["UploadBy"];
    let UPAID = row["UPAID"];
    let Contract = row["Contract"];
    let DocumentType = row["DocumentType"];
    let ReconicleNumber = row["ReconicleNumber"];
    let DeliveryPriceType = row["DeliveryPriceType"];
    let GPCode = row["GPCode"];
    let Notes = row["Notes"];

    ///var Value = row["Value"];

    $('#inputhiddenRegister').val(RegisterQID);
    $('#inputhiddenTransaction').val(TransactionQID);
    $('#inputDateTimes').val(DateTime);
    if (UploadBy !== '') {
        jQuery('#optgroupUploadByQIDoption').html('');
        jQuery('#optgroupUploadByQIDoption').append('<option value="' + UploadByQID + '">' + UploadByQID_Name + '</option>');
        $('#selectUploadByQID').val(UploadBy);
    }


    $('#inputUPAID').val(UPAID);
    $('#inputContract').val(Contract);
    $('#inputDocumentType').val(DocumentType);
    $('#inputReconicleNumber').val(ReconicleNumber);
    $('#inputDeliveryPriceType').val(DeliveryPriceType);
    $('#inputGPCode').val(GPCode);
    $('#textareaNotes').val(Notes);







}

function Transaction_Upload_delete(iQID) {
    jQuery('#inputhiddeniQID').val(iQID);
}
function Transaction_Upload_Delete_confirm() {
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

    var srv = "/iServices/Core/Pos/Transaction_Uploads.asmx/iPos_Transaction_Uploads_Sp_Del";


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
                Transaction_Upload_Qry();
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
function InitTransaction_Upload() {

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
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#loginform", "before");
                jQuery('#divShowProgress').remove();
            }
        });
}

function NewTransaction_Uploads() {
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
    Transaction_Upload_Qry(RegisterQID + ',' + TransactionQID);

}