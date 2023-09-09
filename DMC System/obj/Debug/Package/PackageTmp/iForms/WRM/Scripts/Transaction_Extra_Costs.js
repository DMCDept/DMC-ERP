jQuery(window).ready(
    function () {
        InitTransaction_Extra_Costs();
    }
);

//Qry
function Transaction_Extra_Costs_Qry(event) {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    $("#TransactionLoad").removeClass(["d-none"]);

    var cred;
    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);

    var argument = [];
    argument.push('');//WarehouseQID
    argument.push('');//TransactionQID       
    argument.push('');//ShippingCurrencyQID
    argument.push('');//InsuranceCurrencyQID
    argument.push('');//QCCurrencyQID
    argument.push('');//FreightCurrencyQID
    argument.push('');//CurrencyQID
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Wrm/Transaction_Extra_Costs.asmx/iWrm_Transaction_Extra_Costs_Sp_Qry";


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
                ShowTransaction_Extra_CostsResults(response.d);
                ShowTransaction_Extra_Costs(response.d);
                $("#TransactionLoad").addClass(["d-none"]);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divTransaction_Extra_Costs", "before");
            }
        });


}

function ShowTransaction_Extra_CostsResults(result) {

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
        AlertDissmissalText(msg, cls, "#divTransaction_Extra_Costs", "before");
        return;
    }

    var tRecordsNo = rows.TotalRecordsNo;
    var tRecords = rows.RecordsNo;
    var tResult = rows.ResultOfRecords;


    $('#btnTotalRecordsNo').append(tRecordsNo);
    $('#btnRecordsNo').append(tRecords);
    $('#btnResultOfRecords').append(tResult);

}
/*
function ShowTransaction_Extra_Costs(result) {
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
function ShowLanguage(result) {
    var rows = jQuery.parseJSON(result);

    var cls = rows.iClass;
    var LanguageList = jQuery('#ulLanguages').html();
    var LanguageContent = jQuery('#langtabContent').html();


    if (cls !== "Success") {
        AlertDissmissalText(cls, "#divTransaction_Extra_Costs", "before");
        return;
    }

    let inputlang = '';



    for (il = 0; il < rows.iDataLang.length; ++il) {
        let lang = '';
        let langContent = '';

        var langrow = rows.iDataLang[il];
        var NodeName = langrow["NodeName"];
        var Name = langrow["Name"];
        var NaturalName = langrow["NaturalName"];
        var Class = langrow["Class"];
        var Icon = langrow["Icon"];
        var NativeName = langrow["NativeName"];

        if (inputlang !== '')
            inputlang += ',';


        var langlink = '';
        langlink = LanguageList.replace('>Standard<', '>' + NativeName + '<');
        langlink = langlink.replace('"languageClass"', '"' + Class + '"');
        langlink = langlink.replace('#DataTabStandard', "#" + NodeName.toLowerCase() + 'DataTab');

        var langtab = '';
        langtab = LanguageContent.replace('id="DataTabStandard"', 'id="' + NodeName.toLowerCase() + 'DataTab"');

        lang = lang + langlink;
        jQuery('#ulLanguages').append(lang);

        langContent = langContent + langtab;
        jQuery('#langtabContent').append(langContent);
        inputlang += NodeName;
    }


    $('#inputhiddenLangs').val(inputlang);
    $("#langdefLbl").eq(0).addClass(["active"]);
    $("#DataTabStandard").addClass(["active"]);

}

function ShowLanguageDetail(result) {
    var rows = jQuery.parseJSON(result);

    var cls = rows.iClass;
    var LanguageListdetail = jQuery('#ulLanguagesdetail').html();
    var LanguageContentdetail = jQuery('#langtabContentdetail').html();


    if (cls !== "Success") {
        AlertDissmissalText(cls, "#divTransaction_Extra_Costs", "before");
        return;
    }

    for (il = 0; il < rows.iDataLang.length; ++il) {
        let langDetail = '';
        let langContentDetail = '';

        var langrow = rows.iDataLang[il];
        var NodeName = langrow["NodeName"];
        var Name = langrow["Name"];
        var NaturalName = langrow["NaturalName"];
        var Class = langrow["Class"];
        var Icon = langrow["Icon"];
        var NativeName = langrow["NativeName"];

        var langlinkdetail = '';
        langlinkdetail = LanguageListdetail.replace('>Standard<!----><', '>' + NativeName + '<');
        langlinkdetail = langlinkdetail.replace('"languageClassdetail"', '"' + Class + '"');
        langlinkdetail = langlinkdetail.replace('#DataTabStandarddetail', "#" + NodeName.toLowerCase() + 'DetailDataTab');

        var langtabdetail = '';
        langtabdetail = LanguageContentdetail.replace('id="DataTabStandarddetail"', 'id="' + NodeName.toLowerCase() + 'DetailDataTab"');

        langDetail = langDetail + langlinkdetail;
        jQuery('#ulLanguagesdetail').append(langDetail);

        langContentDetail = langContentDetail + langtabdetail;
        jQuery('#langtabContentdetail').append(langContentDetail);
    }

    $("#langdefLbldetail").eq(0).addClass(["active"]);
    $("#DataTabStandarddetail").addClass(["active"]);

}

//Reevaluate and Update
function GetTransactionQID() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();    

    var cred;
    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);

    let TransactioniUID = jQuery('#inputTransactioniUID').val();

    var argument = [];
    argument.push('');//WarehouseQID
    argument.push('');//iQID       
    argument.push('');//RepQID
    argument.push('');//GranteeQID
    argument.push('');//ImpactWarehouseQID
    argument.push('');//ImpactQID
    argument.push('');//BatchQID
    argument.push('');//KeeperQID
    argument.push('');//ConfirmKeeperQID
    argument.push('');//Top
    argument.push('[iUID] = \'' + TransactioniUID + '\'');//Where
    argument.push('');//Keyword
    argument.push('');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Wrm/Transactions.asmx/iWrm_Transactions_Sp_Qry_Extra_Costs";    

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
                ResultReevaluateTransaction_Extra_Cost(response.d);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divTransactions", "before");
            }
        });
}

function ResultReevaluateTransaction_Extra_Cost(result) {

    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divTransaction_Extra_Costs", "before");
        return;
    }
    var row = rows.iData[0];
    var WarehouseQID = row["WarehouseQID"];
    var iQID = row["iQID"];
    var iUID = row["iUID"];
    var DateTime = row["DateTime"];
    ///var Value = row["Value"];
    var GranteeQID_Name = row["GranteeQID_Name"];

    $('#inputhiddenWarehouse').val(WarehouseQID);
    $('#inputhiddenTransaction').val(iQID);
    $('#inputhiddenTransactioniUID').val(iUID);
    $('#labelTransactionDate').text(DateTime);
    $('#labelGranteeName').text(GranteeQID_Name);
    //$('#inputTransactionValue').text(Value);
    ReevaluateTransaction_Extra_Cost();
    Transaction_Extra_Costs_View(WarehouseQID + ',' + iQID);

}

function ReevaluateTransaction_Extra_Cost() {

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
    let WarehouseQID = $('#inputhiddenWarehouse').val();
    let iQID = $('#inputhiddenTransaction').val();

    let DistTotalCustom = '';
    if ($("#checkboxDistTotalCustom").is(':checked'))
        DistTotalCustom = true;
    else
        DistTotalCustom = false;
    argument.push(WarehouseQID);//WarehouseQID   0
    argument.push(iQID);//iQID 1
    argument.push(DistTotalCustom);//iQID 1

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);

    var srv = "/iServices/Core/Wrm/Transaction_Extra_Costs.asmx/iWrm_Transaction_Extra_Costs_Sp_Reevaluate";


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
                TransactionProducts_Extra_Costs_Qry();
                var message = JSON.parse(response.d);
                AlertDissmissalText(message.iMessage, message.iClass, "#divTransaction_Extra_Costs", "before");
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divTransaction_Extra_Costs", "before");
            }
        });

}


function Transaction_Extra_Costs_Update() {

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

    let WarehouseQID = jQuery('#inputhiddenWarehouse').val();
    let TransactionQID = $('#inputhiddenTransaction').val();
   
    argument.push(WarehouseQID);//WarehouseQID   0
    argument.push(WarehouseQID);//WarehouseQIDOld 1
    argument.push(TransactionQID);//TransactionQID  2
    argument.push(TransactionQID);//TransactionQIDOLD 3
       

    //let Date = jQuery('#inputDate').val();
    //argument.push(Date);//Date    4
    argument.push('');//Date    4

    //let Method = jQuery('#inputMethod').val();
    //argument.push(Method);//Method     5
    argument.push('CST');//Method     5

    //let ShippingCurrencyQID = $('#SelectShippingCurrency').val();
    //argument.push(ShippingCurrencyQID);//ShippingCurrencyQID    6
    argument.push('');//ShippingCurrencyQID    6

    //let ShippingValue = jQuery('#inputShippingValue').val();
    //argument.push(ShippingValue);//ShippingValue     7
    argument.push(0);//ShippingValue     7

    //let ShippingExchange = jQuery('#inputShippingExchange').val();
    //argument.push(ShippingExchange);//ShippingExchange     8
    argument.push('');//ShippingExchange     8
        
    //let ShippingExchangeValue = jQuery('#inputShippingExchangeValue').val();
    //argument.push(ShippingExchangeValue);//ShippingExchangeValue     9
    argument.push(1);//ShippingExchangeValue     9

    //let LocalShippingValue = jQuery('#inputLocalShippingValue').val();
    //argument.push(LocalShippingValue);//LocalShippingValue    10
    argument.push(0);//LocalShippingValue    10

    //let InsuranceCurrencyQID = jQuery('#inputInsuranceCurrencyQID').val();
    //argument.push(InsuranceCurrencyQID);//InsuranceCurrencyQID     11
    argument.push('');//InsuranceCurrencyQID     11
  
    //let InsuranceValue = jQuery('#inputInsuranceValue').val();
    //argument.push(InsuranceValue);//InsuranceValue     12
    argument.push(0);//InsuranceValue     12
  
    //let InsuranceExchange = jQuery('#inputInsuranceExchange').val();
    //argument.push(InsuranceExchange);//InsuranceExchange     13
    argument.push('');//InsuranceExchange     13
  
    //let InsuranceExchangeValue = jQuery('#inputInsuranceExchangeValue').val();
    //argument.push(InsuranceExchangeValue);//InsuranceExchangeValue     14
    argument.push(1);//InsuranceExchangeValue     14
  
    //let LocalInsuranceValue = jQuery('#inputLocalInsuranceValue').val();
    //argument.push(LocalInsuranceValue);//LocalInsuranceValue     15
    argument.push(0);//LocalInsuranceValue     15

    //let QCCurrencyQID = $('#SelectQCCurrency').val();
    //argument.push(QCCurrencyQID);//QCCurrencyQID    16
    argument.push('');//QCCurrencyQID    16
  
    //let QCValue = jQuery('#inputQCValue').val();
    //argument.push(QCValue);//QCValue     17
  
    //let QCExchange = jQuery('#inputQCExchange').val();
    //argument.push(QCExchange);//QCExchange     18
  
    //let QCExchangeValue = jQuery('#inputQCExchangeValue').val();
    //argument.push(QCExchangeValue);//QCExchangeValue     19
  
    //let LocalQCValue = jQuery('#inputLocalQCValue').val();
    //argument.push(LocalQCValue);//LocalQCValue     20

    argument.push(0);//QCValue     17
    argument.push('');//QCExchange     18
    argument.push(1);//QCExchangeValue     19
    argument.push(0);//LocalQCValue     20

    //let FreightCurrencyQID = jQuery('#SelectFreightCurrency').val();
    //argument.push(FreightCurrencyQID);//FreightCurrencyQID     21
    argument.push('');//FreightCurrencyQID     21
  
    //let FreightValue = jQuery('#inputFreightValue').val();
    //argument.push(FreightValue);//FreightValue    22
  
    //let FreightExchange = jQuery('#inputFreightExchange').val();
    //argument.push(FreightExchange);//FreightExchange    23
  
    //let FreightExchangeValue = jQuery('#inputFreightExchangeValue').val();
    //argument.push(FreightExchangeValue);//FreightExchangeValue    24
  
    //let LocalFreightValue = jQuery('#inputLocalFreightValue').val();
    //argument.push(LocalFreightValue);//LocalFreightValue     25
  
    //let LocalTradeValue = jQuery('#inputLocalTradeValue').val();
    //argument.push(LocalTradeValue);//LocalTradeValue    26
  
    //let Value = jQuery('#inputValue').val();
    //argument.push(Value);//Value    27

    argument.push(0);//FreightValue    22
    argument.push('');//FreightExchange    23
    argument.push(1);//FreightExchangeValue    24
    argument.push(0);//LocalFreightValue     25
    argument.push(0);//LocalTradeValue    26
    argument.push(0);//Value    27
    let VendorValue = $('#inputVendorValue').val();
    argument.push(VendorValue);//Value    29

    let CustomeValue = $('#inputCustomeValue').val();
    argument.push(CustomeValue);//Value    28


       
    let CurrencyQID = $('#selectCurrencyQID').val();
    argument.push(CurrencyQID);//CurrencyQID    30
    //argument.push('');//CurrencyQID    28
     
    //let Exchange = $('#inputExchange').val();
    //argument.push(Exchange);//Exchange    29

    //let ExchangeValue = jQuery('#inputExchangeValue').val();
    //argument.push(ExchangeValue);//ExchangeValue     30
     
    //let LocalValue = jQuery('#inputLocalValue').val();
    //argument.push(LocalValue);//LocalValue     31

    argument.push('');//Exchange    29
    let ExchangeValue = jQuery('#inputExchangeValue').val();
    argument.push(ExchangeValue);//ExchangeValue     30

    let ExchangeCustome = jQuery('#inputExchangeCustome').val();
    argument.push(ExchangeCustome);//ExchangeValue  33

    argument.push(0);//LocalValue     31

    let TransactionValue = jQuery('#inputTransactionValue').val();
    argument.push(TransactionValue);//TransactionValue      32  

    //let ClearanceCurrencyQID = $('#SelectClearanceCurrency').val();
    //argument.push(ClearanceCurrencyQID);//ClearanceCurrencyQID    33
    argument.push('');//ClearanceCurrencyQID    33
     
    let ClearanceShipping = jQuery('#inputClearanceShipping').val();
    argument.push(ClearanceShipping);//ClearanceShipping        34  
   
    let ClearanceInsurance = jQuery('#inputClearanceInsurance').val();
    argument.push(ClearanceInsurance);//ClearanceInsurance        35
       
    let ClearanceQC = jQuery('#inputClearanceQC').val();
    argument.push(ClearanceQC);//ClearanceQC        36    
       
    let ClearanceFreight = jQuery('#inputClearanceFreight').val();
    argument.push(ClearanceFreight);//ClearanceFreight        37   
       
    let ClearanceValue = jQuery('#inputClearanceValue').val();
    argument.push(ClearanceValue);//ClearanceValue        38   
       
    let Demurrage = jQuery('#inputDemurrage').val();
    argument.push(Demurrage);//Demurrage        39   
       
    let LandingCost = jQuery('#inputLandingCost').val();
    argument.push(LandingCost);//LandingCost        40  
       
    let ClearanceFees = jQuery('#inputClearanceFees').val();
    argument.push(ClearanceFees);//ClearanceFees        41 
       
    let VerificationFees = jQuery('#inputVerificationFees').val();
    argument.push(VerificationFees);//VerificationFees        42  
       
    let BankFees = jQuery('#inputBankFees').val();
    argument.push(BankFees);//BankFees        43  
      
    let LocalShipping = jQuery('#inputLocalShipping').val();
    argument.push(LocalShipping);//LocalShipping        44 

    let Expenses = jQuery('#inputExpenses').val();
    argument.push(Expenses);//Expenses        45  

    let OtherValues = jQuery('#inputOtherValues').val();
    argument.push(OtherValues);//OtherValues        46  

   
    //var standardDiv = jQuery('#DataTabStandard');

    let Notes = $('#textareaNotes').val();
    argument.push(Notes);//Note  47

    let TaxVAT = $('#inputTaxVAT').val();
    argument.push(TaxVAT);//Note  47

    let TaxWithHolding = $('#inputTaxWithHolding').val();
    argument.push(TaxWithHolding);//Note  47

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);

    var srv = "/iServices/Core/Wrm/Transaction_Extra_Costs.asmx/iWrm_Transaction_Extra_Costs_Sp_Upd";
    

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
                //saveTableLocalizations(response.d);
                ViewTransaction_Extra_Costs(response.d);
                TransactionProducts_Extra_Costs_Qry();
                //ViewSelectCommands(response.d);
                //viewTableLocalizations(response.d);
                //UpdateTransactionRow(argument); 
                //$("#SelectImpactWarehouse").attr("disabled", "true");               
                 AlertDissmissalText('Transaction Extra Cost Updated Successfully!', "Success", "#divTransaction_Extra_Costs", "before");
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divTransaction_Extra_Costs", "before");
            }
        });
}

function saveTableLocalizations(result) {
    var rows = JSON.parse(result);


    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    var cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);

    var WarehouseQID = $('#inputhiddenWarehouse').val();
    var TransaactionQID = $('#inputhiddenTransaction').val();

    var keysArgu = [WarehouseQID, TransactionQID];

    let Key1St = keysArgu[0];
    let Key2Nd = keysArgu[1];

    var langArgu = [];

    let ObjectName = '[iWrm].[Transaction_Extra_Costs]';
    langArgu.push(ObjectName);//ObjectName


    let Keys = '';
    Keys = 'Key1St=' + Key1St + '|' + Key2Nd;
    langArgu.push(Keys);


    var LangD = jQuery('#inputhiddenLangs').val();
    var LangRows = LangD.split(',');

    for (il = 0; il < LangRows.length; ++il) {

        var NodeName = LangRows[il];

        var langDiv = jQuery('#' + NodeName.toLowerCase() + 'DataTab');

        var LangNotes = langDiv.find('#textareaNotes').val();


        let Langs = 'Langs:' + NodeName;
        langArgu.push(Langs);//iQID

        if (LangNotes !== '') {
            Field = 'Notes|' + LangNotes;
            langArgu.push(Field);
        }

    }

    var data = { Credential: arr, Data: langArgu };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Lang/TableLocalizations.asmx/Save";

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
                let SaveResponse = response.d;
                if (SaveResponse.includes('0')) AlertDissmissalText("Transaction Localizations Was Not Saved!", "Danger", "#divTransaction_Extra_Costs", "before");
                else AlertDissmissalText("Transaction Localizations Saved Successfully!", "Success", "#divTransaction_Extra_Costs", "before");
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divTransaction_Extra_Costs", "before");
            }
        });
}
/*
function ShowNewTransaction_Extra_Costs(result) {

    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divTransaction_Extra_Costs", "before");
        return;
    }


    var rownumber = '*';

    var newrowdetails = '';

    formLbl = "$('#FormLbl').text('Update');";

    for (c = 0; c < rows.iData.length; ++c) {

        var row = rows.iData[c];
        var iQID = row["iQID"];
        var iUID = row["iUID"];
        var DateTime = row["DateTime"];
        var ImpactWarehouseQID = row["ImpactWarehouseQID"];
        var WarehouseQID = row["WarehouseQID"];
        var WarehouseQID_Name = row["WarehouseQID_Name"];
        var ImpactWarehouseQID_Name = row["ImpactWarehouseQID_Name"];
        var ImpactQID_Name = row["ImpactQID_Name"];
        var Description = row["Description"];
        var IsConfirmed = row["IsConfirmed"];


        newrowdetails += '<tr class="align-content-center bg-info text-white"  id="' + WarehouseQID + '-' + iQID + '-tr">';
        newrowdetails += '<td class="text-nowrap text-center align-middle" scope="row">' + rownumber + '</td>';

        newrowdetails += '<td class="align-middle" id ="' + WarehouseQID + '-' + iQID + '-iUIDField">' + iUID + '</td>';
        newrowdetails += '<td class="align-middle" id ="' + WarehouseQID + '-' + iQID + '-DateTimeField">' + DateTime + '</td>';
        newrowdetails += '<td class="align-middle" id ="' + WarehouseQID + '-' + iQID + '-ImpactWarehouseQID_NameField">' + ImpactWarehouseQID_Name + ' / ' + WarehouseQID_Name + '</td>';
        newrowdetails += '<td class="align-middle" id ="' + WarehouseQID + '-' + iQID + '-ImpactQID_NameField">' + ImpactQID_Name + '</td>';
        newrowdetails += '<td class="align-middle" id ="' + WarehouseQID + '-' + iQID + '-DescriptionField">' + Description + '</td>'

        newrowdetails += '<td class="text-center">';
        //table row Controls
        newrowdetails += '<a class="btn btn-info waves-effect waves-light btn-sm btn-circle m-2" name="' + WarehouseQID + ',' + iQID + '" onclick="Transaction_Extra_Costs_View(' + "'ViewCick'" + ', this.name);' + formLbl + '" data-toggle="modal" data-target=".bs-addDef-modal-lg"><i class="ti-pencil-alt"></i></a>';
        if (IsConfirmed === true || IsConfirmed === 'True')
            newrowdetails += '<button class="btn btn-danger btn-sm waves-effect waves-light btn-circle m-2" disabled ><i class="ti-trash"></i></button>';
        else
            newrowdetails += '<button id ="' + iQID + '-delbtn" class="btn btn-danger btn-sm waves-effect waves-light btn-circle m-2" data-toggle="modal" name="' + WarehouseQID + ',' + iQID + '" onclick="Transaction_Extra_Costs_View(' + "'DeleteCick'" + ', this.name);" data-target="#delDefModal" data-whatever="@mdo" type="button"><i class="ti-trash"></i></button>';
        //end table row
        newrowdetails += '</td>';
        newrowdetails += '</tr>';

    }

    $('#tbodyTransaction_Extra_Costs').prepend(newrowdetails);

}

function UpdateTransactionRow(data) {

    let stringifyrow = JSON.stringify(data);

    let row = JSON.parse(stringifyrow);

    var iQID = row[0];

    $('#inputhiddenTransaction').val(iQID);
    var UpdRow = jQuery('#' + iQID + '-tr');

    let iUID = row[2];
    let DateTime = row[6];
    let IsConfirmed = row[18];
    let ImpactWarehouseQID_Name = $('#inputhiddenImpactWarehouse_Name').val();
    let WarehouseQID_Name = $('#inputhiddenWarehouse_Name').val();
    let ImpactQID_Name = $('#inputhiddenImpactQID_Name').val();

    UpdRow.find('#' + WarehouseQID + '-' + iQID + '-iUIDField').text(iUID);
    UpdRow.find('#' + WarehouseQID + '-' + iQID + '-DateTimeField').text(DateTime);
    UpdRow.find('#' + WarehouseQID + '-' + iQID + '-ImpactWarehouseQID_NameField').text(ImpactWarehouseQID_Name + ' / ' + WarehouseQID_Name);
    UpdRow.find('#' + WarehouseQID + '-' + iQID + '-ImpactQID_NameField').text(ImpactQID_Name);
    UpdRow.find('#' + WarehouseQID + '-' + iQID + '-DescriptionField').text(Description);

    if (IsConfirmed === true || IsConfirmed === 'True')
        UpdRow.find('#' + WarehouseQID + '-' + iQID + '-delbtn').attr("disabled", "true");
}
*/
//Delete
function Transaction_Extra_Costs_Delete() {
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

    let WarehouseQID = $('#inputhiddenWarehouse').val();
    let TransactionQID = $('#inputhiddenTransaction').val();

    argument.push(WarehouseQID);//WarehouseQID  
    argument.push(TransactionQID);//TransactionQID     
    argument.push('');//iDeleteRelatedData
    argument.push('');//iReference


    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);

    var srv = "/iServices/Core/Wrm/Transaction_Extra_Costs.asmx/iWrm_Transaction_Extra_Costs_Sp_Del";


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
                let SaveResponse = response.d;
                $('#inputhiddenWarehouse').val('');
                $('#inputhiddenTransaction').val('');
                if (SaveResponse.includes('The DELETE statement conflicted')) AlertDissmissalText("Sorry You Cant Delete This Transaction, it is Already Used!!", "Danger", "#divTransaction_Extra_Costs", "before");
                else {
                    Transaction_Extra_Costs_Qry('Search');
                    AlertDissmissalText("Transaction Extra Cost Deleted Successfully!", "Warning", "#divTransaction_Extra_Costs", "before");
                }
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divTransaction_Extra_Costs", "before");
            }
        });

}

function DeleteTransaction(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divTransaction_Extra_Costs", "before");
        return;
    }

    let stringRow = JSON.stringify(rows.iData[0]);
    let row = JSON.parse(stringRow);


    var WarehouseQID = row["WarehouseQID"];
    $('#inputhiddenWarehouse').val(WarehouseQID);

    var TransactionQID = row["TransactionQID"];
    $('#inputhiddenTransaction').val(TransactionQID);

}

//View
function Transaction_Extra_Costs_View(Argu) {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    var Argus = Argu.split(',', 2);
    let WarehouseQID = Argus[0];
    let TransactionQID = Argus[1];

    let cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);

    var argument = [];

    argument.push(WarehouseQID);//WarehouseQID
    argument.push(TransactionQID);//TransactionQID       
    argument.push('');//ShippingCurrencyQID
    argument.push('');//InsuranceCurrencyQID
    argument.push('');//QCCurrencyQID
    argument.push('');//FreightCurrencyQID
    argument.push('');//CurrencyQID
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Wrm/Transaction_Extra_Costs.asmx/iWrm_Transaction_Extra_Costs_Sp_Qry";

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
                ViewTransaction_Extra_Costs(response.d);
                //TransactionProducts_Extra_Costs_Qry();
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divTransaction_Extra_Costs", "before");
            }
        });


}

function ViewTransaction_Extra_Costs(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divTransaction_Extra_Costs", "before");
        return;
    }

    let stringRow = JSON.stringify(rows.iData[0]);
    let row = JSON.parse(stringRow);


    let WarehouseQID = row["WarehouseQID"];
    let TransactionQID = row["TransactionQID"];
    let Date = row["Date"];
    let Method  = row["Method"];
    let ShippingCurrencyQID  = row["ShippingCurrencyQID"];
    let ShippingValue = row["ShippingValue"];
    let ShippingExchange  = row["ShippingExchange"];
    let ShippingExchangeValue  = row["ShippingExchangeValue"];
    let LocalShippingValue  = row["LocalShippingValue"];
    let InsuranceCurrencyQID  = row["InsuranceCurrencyQID"];
    let InsuranceValue = row["InsuranceValue"];
    let InsuranceExchange = row["InsuranceExchange"];
    let InsuranceExchangeValue = row["InsuranceExchangeValue"];
    let LocalInsuranceValue = row["LocalInsuranceValue"];
    let QCCurrencyQID = row["QCCurrencyQID"];
    let QCValue = row["QCValue"];
    let QCExchange  = row["QCExchange"];
    let QCExchangeValue = row["QCExchangeValue"];
    let LocalQCValue  = row["LocalQCValue"];
    let FreightCurrencyQID  = row["FreightCurrencyQID"];
    let FreightValue = row["FreightValue"];
    let FreightExchange  = row["FreightExchange"];
    let FreightExchangeValue = row["FreightExchangeValue"];
    let LocalFreightValue  = row["LocalFreightValue"];
    let LocalTradeValue  = row["LocalTradeValue"];
    let Value  = row["Value"];
    let VendorValue = row["VendorValue"];
    let CustomeValue = row["CustomeValue"];
    let CurrencyQID = row["CurrencyQID"];
    let Exchange = row["Exchange"];
    let ExchangeValue  = row["ExchangeValue"];
    let ExchangeCustome = row["ExchangeCustome"];
    let LocalValue = row["LocalValue"];
    let TransactionValue = row["TransactionValue"];
    let ClearanceCurrencyQID  = row["ClearanceCurrencyQID"];
    let ClearanceShipping  = row["ClearanceShipping"];
    let ClearanceInsurance  = row["ClearanceInsurance"];
    let ClearanceQC  = row["ClearanceQC"];
    let ClearanceFreight = row["ClearanceFreight"];
    let ClearanceValue = row["ClearanceValue"];
    let Demurrage = row["Demurrage"];
    let LandingCost = row["LandingCost"];
    let ClearanceFees = row["ClearanceFees"];
    let VerificationFees  = row["VerificationFees"];
    let BankFees = row["BankFees"];
    let LocalShipping = row["LocalShipping"];
    let Expenses = row["Expenses"];
    let OtherValues = row["OtherValues"];
    let Notes = row["Notes"];
    let TaxVAT = row["TaxVAT"];
    let TaxWithHolding = row["TaxWithHolding"];
    let iAccountQID = row["iAccountQID"];
    let iEntry = row["iEntry"];
    let iEntryTime = row["iEntryTime"];
    let iEntrySystem = row["iEntrySystem"];
    let iEntryDevice = row["iEntryDevice"];
    let iModify = row["iModify"];
    let iModifyTime = row["iModifyTime"];
    let iModifySystem = row["iModifySystem"];
    let iModifyDevice = row["iModifyDevice"];
    let iAccountQID_Name = row["iAccountQID_Name"];
    let WarehouseQID_Name = row["WarehouseQID_Name"];
    let TransactionQID_Description = row["TransactionQID_Description"];
    let CurrencyQID_Name = row["CurrencyQID_Name"];
    let ShippingCurrencyQID_Name  = row["ShippingCurrencyQID_Name"];                
    let InsuranceCurrencyQID_Name = row["InsuranceCurrencyQID_Name"];                
    let FreightCurrencyQID_Name  = row["FreightCurrencyQID_Name"];                
    let QCCurrencyQID_Name = row["QCCurrencyQID_Name"];  

    if (QCValue.includes(',') ||
        QCExchange.includes(',') ||
        QCExchangeValue.includes(',') ||
        LocalQCValue.includes(',') ||
        FreightValue.includes(',') ||
        FreightExchangeValue.includes(',') ||
        LocalFreightValue.includes(',') ||
        LocalTradeValue.includes(',') ||
        Value.includes(',') ||
        VendorValue.includes(',') ||
        CustomeValue.includes(',') ||
        ExchangeValue.includes(',') ||
        LocalValue.includes(',') ||
        TransactionValue.includes(',') ||
        ClearanceQC.includes(',') ||
        ClearanceValue.includes(',') ||
        Demurrage.includes(',') ||
        LandingCost.includes(',') ||
        ClearanceFees.includes(',') ||
        VerificationFees.includes(',') ||
        BankFees.includes(',') ||
        Expenses.includes(',') ||
        OtherValues.includes(',') ||  
        TaxVAT.includes(',') ||
        TaxWithHolding.includes(',')) {

        QCValue = QCValue.replace(',', '');
        QCExchange = QCExchange.replace(',', '');
        QCExchangeValue = QCExchangeValue.replace(',', '');
        LocalQCValue = LocalQCValue.replace(',', '');
        FreightValue = FreightValue.replace(',', '') ;
        FreightExchangeValue = FreightExchangeValue.replace(',', '');
        LocalFreightValue = LocalFreightValue.replace(',', '');
        LocalTradeValue = LocalTradeValue.replace(',', '');
        Value = Value.replace(',', '');
        VendorValue = VendorValue.replace(',', '');
        CustomeValue = CustomeValue.replace(',', '');
        ExchangeValue = ExchangeValue.replace(',', '');
        ExchangeCustome = ExchangeCustome.replace(',', '');
        LocalValue = LocalValue.replace(',', '');
        TransactionValue = TransactionValue.replace(',', '');
        ClearanceQC = ClearanceQC.replace(',', '');
        ClearanceValue = ClearanceValue.replace(',', '');
        Demurrage = Demurrage.replace(',', '');
        LandingCost = LandingCost.replace(',', '');
        ClearanceFees = ClearanceFees.replace(',', '');
        VerificationFees = VerificationFees.replace(',', '');
        BankFees = BankFees.replace(',', '');
        Expenses = Expenses.replace(',', '');
        OtherValues = OtherValues.replace(',', '');
        TaxVAT = TaxVAT.replace(',', '');
        TaxWithHolding = TaxWithHolding.replace(',', '');
    }

    $('#inputhiddenWarehouse').val(WarehouseQID);
    $('#inputhiddenTransaction').val(TransactionQID);
    $('#inputhiddenWarehouse_Name').val(WarehouseQID_Name);
    $('#inputhiddenTransactionDescription').val(TransactionQID_Description);
    $('#inputhiddenCurrencyQID_Name').val(CurrencyQID_Name);
    $('#inputhiddenShippingCurrencyQID_Name').val(ShippingCurrencyQID_Name);
    $('#inputhiddenInsuranceCurrencyQID_Name').val(InsuranceCurrencyQID_Name);
    $('#inputhiddenFreightCurrencyQID_Name').val(FreightCurrencyQID_Name);
    $('#inputhiddenQCCurrencyQID_Name').val(QCCurrencyQID_Name);
    $('#inputhiddeniAccountQID').val(iAccountQID);
    $('#textareaNotes').val(Notes);
    $('#inputDemurrage').val(Demurrage);
    console.log($('#inputDemurrage').val());
    $('#inputLandingCost').val(LandingCost);
    $('#inputVerificationFees').val(VerificationFees);
    $('#inputBankFees').val(BankFees);
    $('#inputLocalShipping').val(LocalShipping);
    $('#inputExpenses').val(Expenses);
    $('#inputOtherValues').val(OtherValues);
    $('#inputTransactionValue').val(TransactionValue);
    $('#inputClearanceShipping').val(ClearanceShipping);
    $('#inputClearanceInsurance').val(ClearanceInsurance);
    $('#inputClearanceQC').val(ClearanceQC);
    $('#inputClearanceFreight').val(ClearanceFreight);
    $('#inputClearanceValue').val(ClearanceValue);
    $('#inputClearanceFees').val(ClearanceFees);
    $('#inputExchangeValue').val(ExchangeValue);
    $('#inputVendorValue').val(VendorValue);
    $('#inputCustomeValue').val(CustomeValue);
    $('#inputExchangeCustome').val(ExchangeCustome);
    $('#inputTaxVAT').val(TaxVAT);
    $('#inputTaxWithHolding').val(TaxWithHolding);
    //$('#selectCurrencyQID  option:selected').val(CurrencyQID);

    jQuery('#selectCurrencyQID').val(CurrencyQID);
    $("#selectCurrencyQID").select2().on('select2:select', function (evt) {
        $(this).attr("title", $(this).val());
    });


}

function ViewSelectCommands(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divTransaction_Extra_Costs", "before");
        return;
    }


    let stringRow = JSON.stringify(rows.iData[0]);
    let row = JSON.parse(stringRow);

    let WarehouseQID = row["WarehouseQID"];
    let TransactionQID = row["TransactionQID"];
    let CurrencyQID = row["CurrencyQID"];
    let CostQID = row["CostQID"];

    let WarehouseQID_Name = row["WarehouseQID_Name"];
    let TransactionQID_Description = row["TransactionQID_Description"];
    let CurrencyQID_Name = row["CurrencyQID_Name"];
    let CostQID_Name = row["CostQID_Name"];



    let warehouseoption = '<option id="selectedWarehouseOption" value="' + WarehouseQID + '"  disapled>' + WarehouseQID_Name + '</option>\n';
    jQuery('#inputhiddenWarehouse').append(warehouseoption);
    jQuery('#inputhiddenWarehouse').val(WarehouseQID);
    $("#inputhiddenWarehouse").select2().on('select2:select', function (evt) {
        $(this).attr("title", $(this).val());
    });

    let Transactionoption = '<option id="selectedTransactionOption" value="' + TransactionQID + '"  disapled>' + TransactionQID_Description + '</option>\n';
    jQuery('#SelectTransaction').append(Transactionoption);
    jQuery('#SelectTransaction').val(TransactionQID);
    $("#SelectTransaction").select2().on('select2:select', function (evt) {
        $(this).attr("title", $(this).val());
    });

    
    
}

function viewTableLocalizations(result) {

    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;


    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divTransaction_Extra_Costs", "before");
        return;
    }


    let TransactioniQID = $('#inputhiddenTransaction').val();
    let ObjectName = '[iWrm].[Transaction_Extra_Costs]';



    for (ll = 0; ll < rows.iDataLocalize.length; ++ll) {

        var row = rows.iDataLocalize[ll];
        //var iQID = row["iQID"];
        //var ObjectName = row["ObjectName"];
        //var Key1St = row["Key1St"];
        //var Key2Nd = row["Key2Nd"];
        //var Key3Rd = row["Key3Rd"];
        //var Key4Th = row["Key4Th"];
        //var KeyOther = row["KeyOther"];
        var ColumnName = row["ColumnName"];
        var DataText = row["DataText"];
        var LanguageCultureQID_iUID = row["LanguageCultureQID_iUID"];

        var langDiv = jQuery('#' + LanguageCultureQID_iUID.toLowerCase() + 'DataTab');


        if (ColumnName === 'Notes')
            langDiv.find('#textareaNotes').val(DataText);

    }


}


/*Details Actions*/
// qry
function TransactionProducts_Extra_Costs_Qry() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    $("#TransactionDetailsLoad").removeClass(["d-none"]);

    var cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);


    var argument = [];
    let WarehouseQID = $('#inputhiddenWarehouse').val();
    let TransactionQID = $('#inputhiddenTransaction').val();

    argument.push(WarehouseQID);//WarehouseQID
    argument.push(TransactionQID);//TransactionQID       
    argument.push('');//SID    
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Wrm/Transaction_Product_Extra_Costs.asmx/iWrm_Transaction_Product_Extra_Costs_Sp_Qry";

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
                //ShowTransactionProductsResults(response.d);
                ShowTransactionProducts(response.d);
                $("#TransactionDetailsLoad").addClass(["d-none"]);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divTransaction_Extra_Costs", "before");
            }
        });


}

function ShowTransactionProducts(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;
    jQuery('#tbodyTransactionDetails').html('');

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divTransactionProducts", "before");
        return;
    }
    formLbl = "$('#detailFormLbl').text('Update');";


    var rownumber = 1;


    var rowdetails = '';
    for (c = 0; c < rows.iData.length; ++c) {

        var row = rows.iData[c];
        var WarehouseQID = row["WarehouseQID"];
        var TransactionQID = row["TransactionQID"];
        var SID = row["SID"];
        let ProductQID_Name = row["ProductQID_Name"];
        let ProductQID_iUID = row["ProductQID_iUID"];
        let ExtraCost = row["ExtraCost"];
        let Value = row["Value"];
        let BatchLot = row['BatchLot'];
        let TotalQuantity = row["TotalQuantity"];

        rowdetails += '<tr class="align-content-center"  id="' + WarehouseQID + '-' + TransactionQID + '-' + SID + '-tr">';
        rowdetails += '<td class="text-nowrap text-center align-middle" scope="row">' + rownumber + '</td>';

        rowdetails += '<td class="align-middle" id ="' + WarehouseQID + '-' + TransactionQID + '-' + SID + '-ProductQID_iUIDField">' + ProductQID_iUID + '</td>';
        rowdetails += '<td class="align-middle" id ="' + WarehouseQID + '-' + TransactionQID + '-' + SID + '-ProductQID_NameField">' + ProductQID_Name + '</td>';
        rowdetails += '<td class="align-middle" id ="' + WarehouseQID + '-' + TransactionQID + '-' + SID + '-BatchLotField">' + BatchLot + '</td>';
        rowdetails += '<td class="align-middle text-center" id ="' + WarehouseQID + '-' + TransactionQID + '-' + SID + '-ExtraCostField">' + ExtraCost + '</td>';
        rowdetails += '<td class="align-middle text-center" id ="' + WarehouseQID + '-' + TransactionQID + '-' + SID + '-ValueField">' + Value + '</td>';
        rowdetails += '<td class="align-middle text-center" id ="' + WarehouseQID + '-' + TransactionQID + '-' + SID + '-TotalQuantityField">' + TotalQuantity + '</td>';

        rowdetails += '<td class="text-center">';
        //table row Controls
        rowdetails += '<a class="btn btn-info waves-effect waves-light btn-sm btn-circle m-2" name="' + WarehouseQID + ',' + TransactionQID + ',' + SID + '" onclick=" GetTransactionProductinfo(this.name); TransactionProduct_Extra_Cost_View(' + "'ViewCick'" + ', this.name);' + formLbl + '" data-toggle="modal" data-target=".bs-addDetail-modal-lg"><i class="ti-pencil-alt"></i></a>';
        //end table row
        rowdetails += '</td>';

        rownumber++;
        rowdetails += '</tr>';
    }
    $('#tbodyTransactionDetails').append(rowdetails);

}

function GetTransactionProductinfo(Argu) {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();
    var cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);

    var Argus = Argu.split(',', 3);
    let WarehouseQID = Argus[0];
    let TransactionQID = Argus[1];
    let SID = Argus[2];

    var argument = [];
    argument.push(WarehouseQID);//WarehouseQID
    argument.push(TransactionQID);//TransactionQID
    argument.push(SID);//SID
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
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Wrm/Transaction_Products.asmx/iWrm_Transaction_Products_Sp_Qry";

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
                ResultTransactionProductinfo(response.d);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#SelectProduct", "before");
            }
        });

}

function ResultTransactionProductinfo(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divTransaction_Extra_Costs", "before");
        return;
    }

    let stringRow = JSON.stringify(rows.iData[0]);
    let row = JSON.parse(stringRow);

    let WarehouseQID = row["WarehouseQID"];
    let TransactionQID = row["TransactionQID"];
    let SID = row["SID"];
    let ProductQID = row["ProductQID"];
    let ProductQID_iUID = row["ProductQID_iUID"];
    let ProductQID_Name = row["ProductQID_Name"];

    $('#labelProductName').text(ProductQID_Name);
    $('#labelProductiUID').text(ProductQID_iUID);

    $('#inputhiddenProduct').val(ProductQID_Name);
    $('#inputhiddenProductiUID').val(ProductQID_iUID);
}

function ShowTransactionProductsResults(result) {

    var rows = JSON.parse(result);

    var detailRecords = jQuery('#btnRecordsNodetail').html();
    jQuery('#btnRecordsNodetail').html('');
    var detailResult = jQuery('#btnResultOfRecordsdetail').html();
    jQuery('#btnResultOfRecordsdetail').html('');

    var msg = rows.iMessage;
    var cls = rows.iClass;


    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divTransaction_Extra_Costs", "before");
        return;
    }
    var tRecords = rows.RecordsNo;
    var tResult = rows.ResultOfRecords;

    $('#btnRecordsNodetail').append(tRecords);
    $('#btnResultOfRecordsdetail').append(tResult);

}

//save
function TransactionProducts_Extra_Cost_Update() {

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

    let WarehouseQID = $('#inputhiddenWarehouse').val();
    let TransactionQID = $('#inputhiddenTransaction').val();
    let SID = $('#inputhiddenTransactionProductExtraCost').val();
     
    argument.push(WarehouseQID);//WarehouseQID   0
    argument.push(WarehouseQID);//WarehouseQIDOld 1
    argument.push(TransactionQID);//TransactionQID  2
    argument.push(TransactionQID);//TransactionQID 3
    argument.push(SID);//SID  4
    argument.push(SID);//SIDOld 5    
   

    let TotalQuantity = $('#inpudetailTotalQuantity').val();
    argument.push(TotalQuantity);//TotalQuantity  6  
   
    let HSCode = $('#inputDetailHSCode').val();
    argument.push(HSCode);//HSCode 7 

    let CustomPct = $('#inputCustomPct').val();
    //argument.push(CustomPct);//CustomPct 8 
    argument.push(CustomPct);//CustomPct 8 
        
    //let TransactionPct = $('#inputTransactionPct').val();
    //argument.push(TransactionPct);//TransactionPct  9 
    argument.push(0);//TransactionPct  9 

    //let ClearanceCurrencyQID = $('SelectClearanceCurrency').val();
    //argument.push(ClearanceCurrencyQID); //ClearanceCurrencyQID 10 
    argument.push(''); //ClearanceCurrencyQID 10 

    let ClearanceShipping = $('#inputdetailClearanceShipping').val();
    argument.push(ClearanceShipping);//ClearanceShipping   11 

    let ClearanceInsurance = $('#inputdetailClearanceInsurance').val();
    argument.push(ClearanceInsurance);//ClearanceInsurance   12  

    let ClearanceQC = $('#inputdetailClearanceQC').val();
    argument.push(ClearanceQC);//ClearanceQC   13 

    let ClearanceFreight = $('#inputdetailClearanceFreight').val();
    argument.push(ClearanceFreight);//ClearanceFreight   14 

    let ClearanceValue = $('#inputdetailClearanceValue').val();
    argument.push(ClearanceValue);//ClearanceValue   15 

    let trValue = jQuery('#inputDetailTransactionValue').val();
    argument.push(trValue);//Value    16

    let VendorValue = jQuery('#inputVendorValue').val();
    argument.push(VendorValue);//Value    16 

    let ExchangeCustome = jQuery('#inputExchangeCustome').val();
    argument.push(ExchangeCustome);//Value    16 

    let ForeignValue = jQuery('#inputDetailTransactionForeignValue').val();
    argument.push(ForeignValue);//ForeignValue

    let trCustom = $('#inputDetailTransactionCustom').val();
    argument.push(trCustom);//Custom    16 

    let VerificationFees = $('#inputdetailVerificationFees').val(); 
    argument.push(VerificationFees);//VerificationFees   17 

    let Expenses = $('#inputdetailExpenses').val();
    argument.push(Expenses);//Expenses   18  

    let OtherValues = $('#inputdetailOtherValues').val();
    argument.push(OtherValues);//OtherValues   19 

    let ProductExpenses = $('#inputProductExpenses').val();
    argument.push(ProductExpenses);//ProductExpenses  20 ==> can be updated

    let ProductFees = $('#inputProductFees').val();
    argument.push(ProductFees);//ProductFees  21 ==> can be updated

    let ProductOtherValues = $('#inputProductOtherValues').val();
    argument.push(ProductOtherValues);//ProductOtherValues  22 ==> can be updated

    let ExtraCost = jQuery('#labeldetailExtraCost').text();
    argument.push(ExtraCost);//ExtraCost  23     

    var standardDiv = jQuery('#DataTabStandarddetail'); 

    let Notes =$('#textareaDetailNotes').val();
    argument.push(Notes);//Notes  24 

    let TaxVAT = $('#inputTaxVAT').val();
    argument.push(TaxVAT);//Notes  24

    let TaxWithHolding = $('#inputTaxWithHolding').val();
    argument.push(TaxWithHolding);//Notes  24 


    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);

    var srv = "/iServices/Core/Wrm/Transaction_Product_Extra_Costs.asmx/iWrm_Transaction_Product_Extra_Costs_Sp_Upd";
    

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
                ViewTransactionProducts_Extra_Cost(response.d);
                UpdateProductRow(argument);
                var message = JSON.parse(response.d);
                AlertDissmissalText(message.iMessage, message.iClass, "#divTransaction_Extra_Costs", "before");
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divTransaction_Extra_Costs", "after");
            }
        });
}

function UpdateProductRow(data) {

    let stringifyrow = JSON.stringify(data);

    let row = JSON.parse(stringifyrow);

    var WarehouseQID = row[0];
    var TransactionQID = row[2];
    var SID = row[4];

    $('#inputhiddenWarehouse').val(WarehouseQID);
    $('#inputhiddenTransaction').val(TransactionQID);
    $('#inputhiddenTransactionProductExtraCost').val(SID);
    var UpdRow = jQuery('#' + WarehouseQID + '-' + TransactionQID + '-' + SID + '-tr');

   
    //var TotalQuantity = row[6];
    let ProductQID_Name = $('#inputhiddenProduct').val();
    let ProductQID_iUID = $('#inputhiddenProductiUID').val(); 
    let ExtraCost = row[23];
    let Value = row[16];


    UpdRow.find('#' + WarehouseQID + '-' + TransactionQID + '-' + SID + '-ProductQID_iUIDField').text(ProductQID_iUID);
    UpdRow.find('#' + WarehouseQID + '-' + TransactionQID + '-' + SID + '-ProductQID_NameField').text(ProductQID_Name);    
    UpdRow.find('#' + WarehouseQID + '-' + TransactionQID + '-' + SID + '-ExtraCostField').text(ExtraCost);
    UpdRow.find('#' + WarehouseQID + '-' + TransactionQID + '-' + SID + '-ValueField').text(Value);


}

//delete
function TransactionProduts_Delete() {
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

    let WarehouseQID = $('#inputhiddenWarehouse').val();
    let TransactionQID = $('#inputhiddenTransaction').val();
    let SID = $('#inputhiddenTransactionProductExtraCost').val();

    argument.push(WarehouseQID);//WarehouseQID  
    argument.push(TransactionQID);//TransactionQID     
    argument.push(SID);//SID
    argument.push('');//iDeleteRelatedData
    argument.push('');//iReference


    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);

    var srv = "/iServices/Core/Wrm/Transaction_Product_Extra_Costs.asmx/iWrm_Transaction_Product_Extra_Costs_Sp_Del";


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
                let SaveResponse = response.d;
                jQuery('#' + WarehouseQID + '-' + TransactionQID + '-' + SID + '-tr').remove();
                if (SaveResponse.includes('The DELETE statement conflicted')) AlertDissmissalText('Sorry You Cant Delete This Transaction Product, it is Already Used!', "Danger", "#divTransaction_Extra_Costs", "after");
                else {
                    TransactionProducts_Extra_Costs_Qry();
                    AlertDissmissalText('Transaction Product Deleted Successfully!', "Warning", "#divTransaction_Extra_Costs", "after");
                }
                //$("#labelBalancedetail").text('');
                //$("#labelBalanceLocaldetail").text('');                
                //$('#inputQuantity').val(0);
                $('#inputhiddenTransactionProductExtraCost').val('');
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divTransaction_Extra_Costs", "after");
            }
        });

}

function DeleteTransactionProduct(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divTransaction_Extra_Costs", "before");
        return;
    }

    let stringRow = JSON.stringify(rows.iData[0]);
    let row = JSON.parse(stringRow);

    //if ($('#inputQuantity').val() === 0) {
    //    let LocalOnHand = row['LocalOnHand'];
    //    $('#labelBalanceLocaldetail').text(LocalOnHand);
    //    let OnHand = row['OnHand'];
    //    $('#labelBalancedetail').text(OnHand);
    //}

    var WarehouseQID = row["WarehouseQID"];
    $('#inputhiddenWarehouse').val(WarehouseQID);
    var TransactionQID = row["TransactionQID"];
    $('#inputhiddenTransaction').val(TransactionQID);
    var SID = row["SID"];
    $('#inputhiddenTransactionProductExtraCost').val(SID);

}

//view
function TransactionProduct_Extra_Cost_View(event, Argu) {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    let cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);
  
    var argument = [];

    var Argus = Argu.split(',', 3);
    let WarehouseQID = Argus[0];
    let TransactionQID = Argus[1];
    let SID = Argus[2];
    $('#inputhiddenTransactionProductExtraCost').val(SID);
    
    argument.push(WarehouseQID);//WarehouseQID
    argument.push(TransactionQID);//TransactionQID       
    argument.push(SID);//SID  
    let Top = 'Top 1';
    argument.push(Top);//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Wrm/Transaction_Product_Extra_Costs.asmx/iWrm_Transaction_Product_Extra_Costs_Sp_Qry";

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
                if (event === 'ViewCick') {
                    ViewTransactionProducts_Extra_Cost(response.d);
                    ViewDetailSelectCommands(response.d);
                    //viewDetailTableLocalizations(response.d);
                }
                if (event === 'DeleteCick')
                    DeleteTransactionProduct(response.d);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divTransaction_Extra_Costs", "after");
            }
        });


} 

function ViewTransactionProducts_Extra_Cost(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divTransaction_Extra_Costs", "before");
        return;
    }

    let stringRow = JSON.stringify(rows.iData[0]);
    let row = JSON.parse(stringRow);

    let EmptyLbl = 'This Field Is Empty';
    var standardDetailDiv = jQuery('#DataTabStandarddetail');


    let WarehouseQID = row["WarehouseQID"];
    let TransactionQID = row["TransactionQID"];
    let SID = row["SID"];   
    let TotalQuantity = row["TotalQuantity"];
    let HSCode = row["HSCode"];
    let CustomPct = row["CustomPct"];
    let TransactionPct = row["TransactionPct"];
    let ClearanceCurrencyQID = row["ClearanceCurrencyQID"];
    let ClearanceShipping = row["ClearanceShipping"];
    let ClearanceInsurance = row["ClearanceInsurance"];
    let ClearanceQC = row["ClearanceQC"];
    let ClearanceFreight = row["ClearanceFreight"];
    let ClearanceValue = row["ClearanceValue"];
    let trValue = row["Value"];
    let ForeignValue = row["ForeignValue"];
    let trCustom = row["Custom"];
    let VerificationFees = row["VerificationFees"];
    let Expenses = row["Expenses"];
    let OtherValues = row["OtherValues"];
    let VendorValue = row["VendorValue"];
    let CustomeValue = row["CustomeValue"];
    let ExchangeCustome = row["ExchangeCustome"];
    let ProductExpenses = row["ProductExpenses"];
    let ProductFees = row["ProductFees"];
    let ProductOtherValues = row["ProductOtherValues"];
    let ExtraCost = row["ExtraCost"];
    let Notes = row["Notes"];
    let TaxVAT = row["TaxVAT"];
    let TaxWithHolding = row["TaxWithHolding"];
    let iAccountQID = row["iAccountQID"];
    let iEntry = row["iEntry"];
    let iEntryTime = row["iEntryTime"];
    let iEntrySystem = row["iEntrySystem"];
    let iEntryDevice = row["iEntryDevice"];
    let iModify = row["iModify"];
    let iModifyTime = row["iModifyTime"];
    let iModifySystem = row["iModifySystem"];
    let iModifyDevice = row["iModifyDevice"];
    let iAccountQID_Name = row["iAccountQID_Name"];
    let TransactionQID_Description = row["TransactionQID_Description"];               
    let WarehouseQID_Name = row["WarehouseQID_Name"];
    let TransactionQID_Notes = row["TransactionQID_Notes"];
    let ProductQID_Name = row["ProductQID_Name"];
    let ProductQID_iUID = row["ProductQID_iUID"];

    if (CustomPct.includes(',') ||
        ClearanceInsurance.includes(',') ||
        ClearanceQC.includes(',') ||
        ClearanceFreight.includes(',') ||
        ClearanceValue.includes(',') ||
        trValue.includes(',') ||
        ForeignValue.includes(',') ||
        trCustom.includes(',') ||
        VerificationFees.includes(',') ||
        Expenses.includes(',') ||
        OtherValues.includes(',') ||
        ProductExpenses.includes(',') ||
        ProductFees.includes(',') ||
        ProductOtherValues.includes(',') ||
        TotalQuantity.includes(',') ||
        ExtraCost.includes(',')) {

        CustomPct = CustomPct.replace(',', '');
        ClearanceInsurance = ClearanceInsurance.replace(',', '');
        ClearanceQC = ClearanceQC.replace(',', '');
        ClearanceFreight = ClearanceFreight.replace(',', '');
        ClearanceValue = ClearanceValue.replace(',', '');
        trValue = trValue.replace(',', '');
        ForeignValue = ForeignValue.replace(',', '');
        trCustom = trCustom.replace(',', '');
        VerificationFees = VerificationFees.replace(',', '');
        Expenses = Expenses.replace(',', '');
        OtherValues = OtherValues.replace(',', '');
        ProductExpenses = ProductExpenses.replace(',', '');
        ProductFees = ProductFees.replace(',', '');
        ProductOtherValues = ProductOtherValues.replace(',', '');
        ExtraCost = ExtraCost.replace(',', '');
        VendorValue = VendorValue.replace(',', '');
        ExchangeCustome = ExchangeCustome.replace(',', '');
        CustomeValue = CustomeValue.replace(',', '');
        TaxVAT = TaxVAT.replace(',', '');
        TaxWithHolding = TaxWithHolding.replace(',', '');
        TotalQuantity = TotalQuantity.replace(',', '');
    }
    
    $('#inputhiddenWarehouse').val(WarehouseQID);
    $('#inputhiddendetailWarehouseQID_Name').val(WarehouseQID_Name);
    $('#inputhiddenTransaction').val(TransactionQID);
    $('#inputhiddendetailTransactionQID_Notes').val(TransactionQID_Notes);


    $('#inputhiddenProduct').val(ProductQID_Name);
    $('#inputhiddenProductiUID').val(ProductQID_iUID);
    $('#inpudetailTotalQuantity').val(TotalQuantity);
    $('#inputDetailHSCode').val(HSCode);
    $('#inputCustomPct').val(CustomPct);
    //$('#labelTotalQuantity').text(TotalQuantity);
    $('#inputDetailTransactionValue').val(trValue);
    $('#inputDetailTransactionForeignValue').val(ForeignValue);
    $('#inputDetailTransactionCustom').val(trCustom);

    $('#inputProductExpenses').val(ProductExpenses);
    $('#inputProductFees').val(ProductFees);
    $('#inputProductOtherValues').val(ProductOtherValues);

    
    $('#inputTransactionPct').val(TransactionPct);
    $('#inputdetailClearanceShipping').val(ClearanceShipping);
    $('#inputdetailClearanceInsurance').val(ClearanceInsurance);
    $('#inputdetailClearanceQC').val(ClearanceQC);
    $('#inputdetailClearanceFreight').val(ClearanceFreight);
    $('#inputdetailClearanceValue').val(ClearanceValue);
    jQuery('#labeldetailExtraCost').text(ExtraCost);

    //$('#inputdetailExtraCost').val(ExtraCost);
    $('#inputdetailOtherValues').val(OtherValues);
    $('#inputVendorValue').val(VendorValue);
    $('#inputCustomeValue').val(CustomeValue);
    $('#inputExchangeCustome').val(ExchangeCustome);
    $('#inputdetailExpenses').val(Expenses);
    $('#inputdetailVerificationFees').val(VerificationFees);
    

    $('#inputhiddenTransactionProductExtraCost').val(SID);
 
    $('#textareaDetailNotes').val(Notes);
    $('#inputTaxVAT').val(TaxVAT);
    $('#inputTaxWithHolding').val(TaxWithHolding);

}

function ViewDetailSelectCommands(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divTransaction_Extra_Costs", "before");
        return;
    }

    let stringRow = JSON.stringify(rows.iData[0]);
    let row = JSON.parse(stringRow);

 


    

}

function viewDetailTableLocalizations(result) {

    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;


    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divTransaction_Extra_Costs", "before");
        return;
    }


    let TransactioniQID = $('#inputhiddenTransaction').val();
    let ObjectName = '[iWrm].[Transaction_Extra_Costs]';



    for (ll = 0; ll < rows.iDataLocalize.length; ++ll) {

        var row = rows.iDataLocalize[ll];
        //var iQID = row["iQID"];
        //var ObjectName = row["ObjectName"];
        //var Key1St = row["Key1St"];
        //var Key2Nd = row["Key2Nd"];
        //var Key3Rd = row["Key3Rd"];
        //var Key4Th = row["Key4Th"];
        //var KeyOther = row["KeyOther"];
        var ColumnName = row["ColumnName"];
        var DataText = row["DataText"];
        var LanguageCultureQID_iUID = row["LanguageCultureQID_iUID"];

        var langDiv = jQuery('#' + LanguageCultureQID_iUID.toLowerCase() + 'DetailDataTab');


        if (ColumnName === 'Notes')
            langDiv.find('#textareaDetailNotes').val(DataText);

    }


}

/*
//WarehouseQID
function inputhiddenWarehouseCommands() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    let warehouse = jQuery('#inputhiddenWarehouse').val();

    if (warehouse !== 'Load') {
        return;
    }

    jQuery('#loadWarehouseOption').remove();

    jQuery('#loadWarehouse').removeClass(["d-none"]);

    var cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);

    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);

    var argument = [];

    //argument.push('');//iQID
    //argument.push('');//WarehouseQID
    //argument.push('');//TypeQID
    //argument.push('');//ClassQID
    //argument.push('');//CategoryQID
    //argument.push('');//DegreeQID
    //let KeeperQID = $('#inputhiddenKeeper').val();
    //argument.push(KeeperQID);//KeeperQID
    ////argument.push('');//KeeperQID
    //argument.push('');//Top
    //argument.push('');//Where
    //argument.push('');//Keyword
    //argument.push('Order By Name ASC');//Order

    //var data = { Credential: arr, Data: argument };
    //var datastr = JSON.stringify(data);
    //var srv = "/iServices/Core/Wrm/Warehouses.asmx/iWrm_TrWarehouses_Sp_Qry";

    argument.push('');//WarehouseQID 
    let KeeperQID = $('#inputhiddenKeeper').val();
    argument.push(KeeperQID);//KeeperQID
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('Order By WarehouseQID_Name ASC');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Wrm/Warehouse_Keepers.asmx/iWrm_Warehouse_Keepers_Sp_Qry";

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
                initWarehouseCommands(response.d);
                jQuery('#loadWarehouse').addClass(["d-none"]);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#inputhiddenWarehouse", "before");
            }
        });


}

function initWarehouseCommands(result) {

    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#inputhiddenWarehouse", "before");
        return;
    }

    let warehouseoption = '<optgroup id="optgroupwarehouseoptions" label="Warehouse List">\n';

    if (rows.iData.length === 0) {
        warehouseoption += '<option value=""> No Data To Provide</option>\n';
    }

    for (z = 0; z < rows.iData.length; ++z) {
        let row = rows.iData[z];
        let WarehouseQID = row["WarehouseQID"];
        let KeeperQID = row["KeeperQID"];
        let WarehouseQID_Name = row["WarehouseQID_Name"];
        warehouseoption += '<option value="' + WarehouseQID + '">' + WarehouseQID_Name + '</option>\n';
    }
    warehouseoption += '</optgroup>';
    jQuery('#inputhiddenWarehouse').append(warehouseoption);
}
*/
//Clear

function clearForm() {
       
    $('#inputhiddenTransactionID').val('');  


   $('#textareaNotes').val("");

    var LangD = jQuery('#inputhiddenLangs').val();
    var LangRows = LangD.split(',');

    for (il = 0; il < LangRows.length; ++il) {

        var NodeName = LangRows[il];

        var langDiv = jQuery('#' + NodeName.toLowerCase() + 'DataTab');
        langDiv.find('#textareaNotes').val('');
    }

    $('#inputhiddenWarehouse').val('');
    $('#inputhiddenTransaction').val('');
}

function clearDetailForm() { 
    $('#inpudetailTotalQuantity').val('');
    $('#inputProductExpenses').val('');
    $('#inputProductFees').val('');
    $('#inputProductOtherValues').val('');
    jQuery('#labelDetailTransactionValue').text('');
    $('#inputCustomPct').val('');
    $('#inputDetailHSCode').val('');
    $('#inputTransactionPct').val('');
    $('#inputdetailClearanceShipping').val('');
    $('#inputdetailClearanceInsurance').val('');
    $('#inputdetailClearanceQC').val('');
    $('#inputdetailClearanceFreight').val('');
    $('#inputdetailClearanceValue').val('');
    $('#inputDetailTransactionValue').val('');
    $('#inputDetailTransactionForeignValue').val('');
    $('#inputDetailTransactionCustom').val('');
    jQuery('#labeldetailExtraCost').text('');
    $('#inputdetailOtherValues').val('');
    $('#inputdetailExpenses').val('');
    $('#inputdetailVerificationFees').val('');
    $('#textareaDetailNotes').val('');
    
    $('#inputhiddenTransactionProductExtraCost').val('');
}

//init
function InitTransaction_Extra_Costs() {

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
                selectCurrencyCommands();
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#loginform", "before");
                jQuery('#divShowProgress').remove();
            }
        });

}


