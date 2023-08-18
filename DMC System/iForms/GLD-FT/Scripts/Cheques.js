jQuery(window).ready(
    function () {
        InitCheques();
    }
);

//CurrentAccountantQID
function GetCurrentAccountant() {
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
    argument.push('');//ContactQID
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('');//Order
    argument.push('true');//Current Accountant
    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Gld/Accountants.asmx/iGld_Accountants_Qry";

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
                GetAccountantQID(response.d);
                let AccountantLbl = jQuery('#CurrentAccountantLbl').html();
                if (AccountantLbl.includes('Loading...'))
                    return;
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divCheques", "before");
            }
        });
}

function GetAccountantQID(result) {

    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divCheques", "before");
        return;
    }

    if (rows.iData.length === 0) {
        $('#AuthorizationModal').modal('show');
    }

    for (c = 0; c < rows.iData.length; ++c) {
        var row = rows.iData[c];
        var iQID = row["iQID"];
        var ContactQID = row["ContactQID"];
        var ContactQID_Name = row["ContactQID_Name"];
        var iAccountQID = row["iAccountQID"];

        $('#inputhiddeniAccountQID').val(iAccountQID);

        let Accountant = $('#inputhiddenAccountant').val();

        if (Accountant === '')
            $('#inputhiddenAccountant').val(iQID);

        //jQuery('#labelAccountantQID').text(iQID);
        jQuery('#CurrentAccountantLbl').text(ContactQID_Name);
    }
}

function GenrateLangTabs() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    var cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);
    var data = { Credential: arr };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Lang/TableLocalizations.asmx/GenrateLangTabs";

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
                ShowLanguage(response.d);
                ShowLanguageDetail(response.d);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divCheques", "before");
            }
        });
}

function ShowLanguage(result) {
    var rows = jQuery.parseJSON(result);

    var cls = rows.iClass;
    var LanguageList = jQuery('#ulLanguages').html();
    var LanguageContent = jQuery('#langtabContent').html();


    if (cls !== "Success") {
        AlertDissmissalText(cls, "#divCheques", "before");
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
        AlertDissmissalText(cls, "#divTransactions", "before");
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

//Qry
function Cheques_Qry() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    $("#ChequesLoad").removeClass(["d-none"]);

    var cred;
    cred = jQuery('#inputhiddenCredential').val();
    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);

    var argument = [];

    let AccountantQID = $('#FilterByAccountant').val();

    argument.push(''); //iQID
    if (AccountantQID === '' || AccountantQID === undefined || AccountantQID === 'undefined')
        AccountantQID = '';
    argument.push(AccountantQID); //AccountantQID
    argument.push(''); //BankQID
    argument.push(''); //GranteeQID
    argument.push(''); //GranteeBankQID
    argument.push(''); //ContactQID
    argument.push(''); //CurrencyQID
    argument.push(''); //CycleQID
    argument.push(''); //StatusID

    argument.push('');//Top
    let inputvaluefilter = $('#inputvaluefilter').val().trim();
    if (inputvaluefilter === '' || inputvaluefilter === null || inputvaluefilter === 'undefined') {
        argument.push('')//Where
    }
    else {
        let selectopretors = $('#selectopretors  option:selected').val();
        if (selectopretors !== null || selectopretors !== 'undefined')
            argument.push('value' + selectopretors + '  \'' + inputvaluefilter + '\'')//Where
        else
            argument.push('')//Where

        
    }

    let Keyword = '%' + jQuery('#inputSearch').val() + '%';
    if (Keyword === null || Keyword === "undefined")
        argument.push('');
    else
        argument.push(Keyword);
    argument.push('ORDER BY [Date] DESC');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);

    var srv = "/iServices/Core/Gld/Cheques.asmx/iGld_Cheques_Sp_Qry_Filter";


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
                ShowChequesResults(response.d);
                ShowCheques(response.d);
                $("#ChequesLoad").addClass(["d-none"]);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divCheques", "before");
            }
        });


}

function ShowChequesResults(result) {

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
        AlertDissmissalText(msg, cls, "#divCheques", "before");
        return;
    }

    var tRecordsNo = rows.TotalRecordsNo;
    var tRecords = rows.RecordsNo;
    var tResult = rows.ResultOfRecords;


    $('#btnTotalRecordsNo').append(tRecordsNo);
    $('#btnRecordsNo').append(tRecords);
    $('#btnResultOfRecords').append(tResult);

}

function ShowCheques(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;
    jQuery('#tbodyCheques').html('');

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divCheques", "before");
        return;
    }
    closemodal = "$('.bs-findDef-modal-lg').modal('hide');";




    var rowdetails = '';
    for (c = 0; c < rows.iData.length; ++c) {

        var row = rows.iData[c];
        let iQID = row["iQID"];
        let iUID = row["iUID"];
        let ChequeNo = row["ChequeNo"];
        let Date = row["Date"];
        let GranteeName = row["GranteeName"];
        let GranteeQID = row["GranteeQID"];
        let GranteeQID_Name = row["GranteeQID_Name"];
        let Value = row["Value"];


        rowdetails += '<tr class="align-content-center" id="' + iQID + '-tr">';

        rowdetails += '<td class="align-middle" id ="' + iQID + '-iUIDField">' + iUID + '</td>';
        rowdetails += '<td class="align-middle" id ="' + iQID + '-ChequeNoField">' + ChequeNo + '</td>';
        rowdetails += '<td class="align-middle" id ="' + iQID + '-DateField">' + Date + '</td>';
        if (GranteeName !== '' && GranteeQID !== '')
            rowdetails += '<td class="align-middle" id ="' + iQID + '-GranteeNameField">' + GranteeQID_Name + '-' + GranteeName + '</td>';
        else {
            if (GranteeName !== '')
                rowdetails += '<td class="align-middle" id ="' + iQID + '-GranteeNameField">' + GranteeName + '</td>';
            else
                rowdetails += '<td class="align-middle" id ="' + iQID + '-GranteeQID_NameField">' + GranteeQID_Name + '</td>';
        }

        rowdetails += '<td class="align-middle text-center" id ="' + iQID + '-ValueField">' + Value + '</td>';
        rowdetails += '<td class="text-center">';
        //table row Controls
        rowdetails += '<a class="btn btn-success waves-effect waves-light btn-sm btn-circle m-2" name="' + iQID + '" onclick="Cheques_View(this.name);' + closemodal + '" ><i class="ti-share"></i></a>';
        //end table row
        rowdetails += '</td>';

        rowdetails += '</tr>';
    }
    $('#tbodyCheques').append(rowdetails);

}

//Save
function Cheque_Savecontinue() {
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

    let iQID = $('#inputhiddenCheque').val();
    var standardDiv = jQuery('#DataTabStandard');
    let event = '';

    if (iQID === '') {
        event = 'Insert';
        argument.push('');//iQID   1

    }
    else {
        event = 'Update';
        argument.push(iQID);//iQID  2
        argument.push(iQID);//iQIDOld 3
    }

    let iUID = '';
    if ($('#inputhiddenChequeID').val() !== '')
        iUID = $('#inputhiddenChequeID').val();
    else iUID = '';
    argument.push(iUID);//iUID    4

    let ChequeNo = jQuery('#inputChequeNo').val();
    argument.push(ChequeNo);//ChequeNo     5

    let AccountantQID = $('#inputhiddenAccountant').val();
    argument.push(AccountantQID);//AccountantQID     5

    //let BankQID = standardDiv.find('#selectBank').val();
   // let GranteeBankQID = jQuery('#selectGranteeBank').val();
    argument.push('');//BankQID     5    

    let GranteeQID = jQuery('#SelectGrantee').val();
    argument.push(GranteeQID);//GranteeQID     5

    let GranteeName = jQuery('#inputGranteeName').val();
    argument.push(GranteeName);//GranteeName     5


    argument.push('');//GranteeBankQID     5

    //let ContactQID = jQuery('#divContactQID').val();
    //argument.push(ContactQID);//ContactQID     5

    argument.push(GranteeQID);//ContactQID     5

    let CurrencyQID = jQuery('#SelectCurrency').val();
    argument.push(CurrencyQID);//CurrencyQID     5

    let Exchange = '';
    argument.push(Exchange);//Exchange     5

    let ExchangeValue = jQuery('#inputExchangeValue').val();;//jQuery('#textareaNotes-Standatd0').val();
    argument.push(ExchangeValue);//ExchangeValue     5

    let Value = jQuery('#inputValue').val();
    argument.push(Value);//Value     5

    let LocalValue = 0;//jQuery('#inputLocalValue').val();
    argument.push(LocalValue);//LocalValue     5

    let ValueText = jQuery('#inputValueText').val();
    argument.push(ValueText);//ValueText     5

    let LocalValueText = jQuery('#inputLocalValueText').val();
    argument.push(LocalValueText);//LocalValueText     5

    let CreateDate = jQuery('#inputCreateDate').val();
    argument.push(CreateDate);//CreateDate     5

    let Date = jQuery('#inputDate').val();
    argument.push(Date);//Date     5

    let DueDate = jQuery('#inputDueDate').val();
    argument.push(DueDate);//Date     5

    let CycleQID = jQuery('#SelectCycle').val();
    argument.push(CycleQID);//CycleQID     5

    //let StatusID = jQuery('#textareaNotes-Standatd0').val();
    argument.push('');//StatusID     5

    let Notes = jQuery('#textareaNotes-Standatd0').val();
    argument.push(Notes);//Notes     5

    argument.push('');//ImageURL     22

    //let Impact = $("input[name='RadioImpact']:checked").val();
    argument.push('D');//Impact     5

    let IsFinished = false;
    argument.push(IsFinished);//IsFinished     5

    argument.push('');//iModify     22


    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);

    var srv = "";

    if (iQID === '') {
        srv = "/iServices/Core/Gld/Cheques.asmx/iGld_Cheques_Sp_Ins";
    }
    else {
        srv = "/iServices/Core/Gld/Cheques.asmx/iGld_Cheques_Sp_Upd";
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
                getCheque(response.d);
                if (event === 'Insert') AlertDissmissalText('Cheques Saved Successfully!', "Success", "#divCheques", "before");
                else AlertDissmissalText('Cheques Updated Successfully!', "Success", "#divCheques", "before");
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divCheques", "before");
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
    var iQID = $('#inputhiddenCheque').val();

    var keysArgu = [WarehouseQID, iQID];

    let Key1St = keysArgu[0];
    let Key2Nd = keysArgu[1];

    var langArgu = [];

    let ObjectName = '[iWrm].[Transactions]';
    langArgu.push(ObjectName);//ObjectName


    let Keys = '';
    Keys = 'Key1St=' + Key1St + '|' + Key2Nd;
    langArgu.push(Keys);//iQID


    var LangD = jQuery('#inputhiddenLangs').val();
    var LangRows = LangD.split(',');

    for (il = 0; il < LangRows.length; ++il) {

        var NodeName = LangRows[il];

        var langDiv = jQuery('#' + NodeName.toLowerCase() + 'DataTab');

        var LangNotes = langDiv.find('#textareaNotes-Standatd0').val();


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
                if (SaveResponse.includes('0')) AlertDissmissalText("Transaction Localizations Was Not Saved!", "Danger", "#divCheques", "before");
                else AlertDissmissalText("Transaction Localizations Saved Successfully!", "Success", "#divCheques", "before");
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divCheques", "before");
            }
        });
}

function getCheque(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divCheques", "before");
        return;
    }

    let stringRow = JSON.stringify(rows.iData[0]);
    let row = JSON.parse(stringRow);

    let iQID = row["iQID"];
    let iUID = row["iUID"];

    $('#inputhiddenCheque').val(iQID);
    $('#inputhiddenChequeID').val(iUID);
    jQuery('#labeliUID').text(iUID);

    $("#btnApplyStatus").removeAttr("disabled");
}

function Cheques_View(iQID) {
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

    argument.push(iQID);//iQID
    argument.push(''); //AccountantQID
    argument.push(''); //BankQID
    argument.push(''); //GranteeQID
    argument.push(''); //GranteeBankQID
    argument.push(''); //ContactQID
    argument.push(''); //CurrencyQID
    argument.push(''); //CycleQID
    argument.push(''); //StatusID
    let Top = 'Top 1';
    argument.push(Top);//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('');//Order
    argument.push('');//iAccountQID

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Gld/Cheques.asmx/iGld_Cheques_Sp_Qry";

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
                //if (event === 'ViewCick') {
                    ChequesStatus_Qry(iQID);
                    ViewCheques(response.d);
                    ViewSelectCommands(response.d);
                    //viewTableLocalizations(response.d);
                //}
                //if (event === 'DeleteCick')
                //    DeleteTransaction(response.d);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divCheques", "before");
            }
        });


}

function ViewCheques(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divCheques", "before");
        return;
    }

    let stringRow = JSON.stringify(rows.iData[0]);
    let row = JSON.parse(stringRow);

    let iQID = row["iQID"];
    let iUID = row["iUID"];
    let ChequeNo = row["ChequeNo"];
    let AccountantQID = row["AccountantQID"];
    let BankQID = row["BankQID"];
    let GranteeQID = row["GranteeQID"];
    let GranteeName = row["GranteeName"];
    let GranteeBankQID = row["GranteeBankQID"];
    let ContactQID = row["ContactQID"];
    let CurrencyQID = row["CurrencyQID"];
    let Exchange = row["Exchange"];
    let ExchangeValue = row["ExchangeValue"];
    let chValue = row["Value"];
    let LocalValue = row["LocalValue"];
    let ValueText = row["ValueText"];
    let LocalValueText = row["LocalValueText"];
    let CreateDate = row["CreateDate"];
    let _Date = row["Date"];
    let DueDate = row["DueDate"];
    let CycleQID = row["CycleQID"];
    let StatusID = row["StatusID"];
    let Notes = row["Notes"];
    //let ImageURL = row["ImageURL"];
    let Impact = row["Impact"];
    let IsFinished = row["IsFinished"];
    let iAccountQID = row["iAccountQID"];

    let BankQID_Name = row["BankQID_Name"];
    let GranteeQID_Name = row["GranteeQID_Name"];
    let GranteeBankQID_Name = row["GranteeBankQID_Name"];
    let ContactQID_Name = row["ContactQID_Name"];
    let AccountantQID_Note = row["AccountantQID_Note"];
    let CurrencyQID_Name = row["CurrencyQID_Name"];
    //let iAccountQID_Name = row["iAccountQID_Name"];
    let CycleQID_Description = row["CycleQID_Description"];
    let StatusID_Name = row["StatusID_Name"];


    var standardDiv = jQuery('#DataTabStandard');

    $('#fileUploadContianer').html('');
    $("#filesTab").removeClass(["disabled"]);

    let path = window.location.href.split('/');
    let ReferenceModule = path[path.length - 2] + '-' + path[path.length - 1];
    let cred = jQuery('#inputhiddenCredential').val().replaceAll('"', "|");

    let uploadIfame = `<iframe src="/iComponents/File_Upload?parmams=ReferenceID:|${iUID}|,ReferenceModule:|${ReferenceModule}|,SourceQID1:|${iQID}|,SourceQID2:null,SourceQID3:null,SourceSID:null,SourceID:null,iAccountQID:|${iAccountQID}|&cred=${cred}&ReferenceDate=${_Date}"
                            width="100%" height="750px"
                        ></iframe>`;
    $('#fileUploadContianer').append(uploadIfame);


    $('#inputhiddenCheque').val(iQID);
    $('#inputhiddenChequeID').val(iUID);

    //basictab
    standardDiv.find('#textareaNotes-Standatd0').val(Notes);
    jQuery('#labeliUID').text(iUID);

    
    $('#inputValue').val(chValue);
   

    jQuery('#inputChequeNo').val(ChequeNo);
    jQuery('#inputGranteeName').val(GranteeName);
    jQuery('#inputExchangeValue').val(ExchangeValue);
    if (CurrencyQID !== '') {
        jQuery('#optgroupCurrencyQIDoption').html('');
        jQuery('#optgroupCurrencyQIDoption').append('<option value="' + CurrencyQID + '">' + CurrencyQID_Name + '</option>');
        jQuery('#selectCurrencyQID').val(CurrencyQID);
    }

    $('#inputReferenceDate').val(_Date);
    jQuery('#inputDate').val(_Date);
    $("#inputDate").on('dp.change', function (e) {
        $(this).val(_Date);
    });

    jQuery('#inputDueDate').val(DueDate);
    $("#inputDueDate").on('dp.change', function (e) {
        $(this).val(DueDate);
    });

    jQuery('#inputCreateDate').val(CreateDate);
    $("#inputCreateDate").on('dp.change', function (e) {
        $(this).val(CreateDate);
    });


    $("#btnApplyStatus").removeAttr("disabled");
    clearinputvalidations();
}

function ViewSelectCommands(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divCheques", "before");
        return;
    }


    let stringRow = JSON.stringify(rows.iData[0]);
    let row = JSON.parse(stringRow);

    let AccountantQID = row["AccountantQID"];
    //let BankQID = row["BankQID"];
    let GranteeQID = row["GranteeQID"];
    let GranteeName = row["GranteeName"];
    let GranteeBankQID = row["GranteeBankQID"];
    let ContactQID = row["ContactQID"];
    let CurrencyQID = row["CurrencyQID"];
    let CycleQID = row["CycleQID"];
    let StatusID = row["StatusID"];
    let iQID = row["iQID"]
    //let BankQID_Name = row["BankQID_Name"];
    let GranteeQID_Name = row["GranteeQID_Name"];
    let GranteeBankQID_Name = row["GranteeBankQID_Name"];
    let ContactQID_Name = row["ContactQID_Name"];
    let AccountantQID_Note = row["AccountantQID_Note"];
    let CurrencyQID_Name = row["CurrencyQID_Name"];
    let CycleQID_Description = row["CycleQID_Description"];
    let StatusID_Name = row["StatusID_Name"];

        
    if (CycleQID !== '') {
        let cycleoption = '<option id="selectedCycleOption" value="' + CycleQID + '" disapled>' + CycleQID_Description + '</option>\n';
        jQuery('#SelectCycle').append(cycleoption);
        jQuery('#SelectCycle').val(CycleQID);
        $("#SelectCycle").select2().on('select2:select', function (evt) {
            $(this).attr("title", $(this).val());
        });
        initStatusCommands(CycleQID, iQID);
    }


    if (GranteeBankQID !== '') {
        let granteeBankoption = '<option id="selectedGranteeBankOption" value="' + GranteeBankQID + '" disapled>' + GranteeBankQID_Name + '</option>\n';
        jQuery('#selectGranteeBank').append(granteeBankoption);
        jQuery('#selectGranteeBank').val(GranteeBankQID);
        $("#selectGranteeBank").select2().on('select2:select', function (evt) {
            $(this).attr("title", $(this).val());
        });
    }

    //if (BankQID !== '') {
    //    let bankoption = '<option id="selectedBankOption" value="' + BankQID + '" disapled>' + BankQID_Name + '</option>\n';
    //    jQuery('#selectBank').append(bankoption);
    //    jQuery('#selectBank').val(BankQID);
    //    $("#selectBank").select2().on('select2:select', function (evt) {
    //        $(this).attr("title", $(this).val());
    //    });
    //}

    if (GranteeQID !== '') {
        let granteeoption = '<option id="selectedGranteeOption" value="' + GranteeQID + '" disapled>' + GranteeQID_Name + '</option>\n';
        jQuery('#SelectGrantee').append(granteeoption);
        jQuery('#SelectGrantee').val(GranteeQID);
        $("#SelectGrantee").select2().on('select2:select', function (evt) {
            $(this).attr("title", $(this).val());
        });
    }
}

function viewTableLocalizations(result) {

    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;


    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divCheques", "before");
        return;
    }


    let TransactioniQID = $('#inputhiddenCheque').val();
    let ObjectName = '[iWrm].[Transactions]';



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
            langDiv.find('#textareaNotes-Standatd0').val(DataText);

    }


}

function initStatusCommands(CycleQID, iQID) {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    var cred;

    cred = jQuery('#inputhiddenCredential').val();
    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);

    if (CycleQID === 'Load' || CycleQID === '') {
        return;
    }

    jQuery('#loadStatus').removeClass(["d-none"]);

    var argument = [];
    argument.push(CycleQID); //CycleQID
    argument.push(''); //StatusID
    argument.push(''); //AccountantQID
    argument.push('');//Top
    if (iQID === '' || iQID === null || iQID === "undefined")
        argument.push('StatusID NOT IN (SELECT SID FROM [iGld].[Cheques_Status] WHERE ChequeQID = \'' + iQID + '\')');//Where
    else
        argument.push('');//Where
    argument.push('');//Keyword
    argument.push('');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Gld/Cheques_Cycle_Status.asmx/iGld_Cheques_Cycle_Status_Sp_Qry_Filter";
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
                initStatus(response.d);
                $("#loadStatus").addClass(["d-none"]);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divPreloader", "after");
            }
        });
}

function initStatus(result) {
    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;

    jQuery('#statusOptions').html('');

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divPreloader", "before");
        return;
    }


    let chartData = '';

    if (rows.iData.length === 0) {
        $("#btnApplyStatus").attr("disabled", "true");
        $("#warnCycleQIDLbl").removeClass(["d-none"]);
        chartData += '<p> No Data To Provide</p>\n';
    }
    else $("#warnCycleQIDLbl").addClass(["d-none"]);

    for (z = 0; z < rows.iData.length; ++z) {
        let row = rows.iData[z];
        let CycleQID = row["CycleQID"];
        let StatusID = row["StatusID"];
        let iUID = row["iUID"];
        let StatusName = row["Name"];

        let pKeys = CycleQID + ',' + StatusID;
        chartData += '<div class="col-md-6 p-2">\n';
        chartData += '<button type="button" name="' + pKeys + '" class="btn btn-block btn-outline-dark" onclick="checkSelectedStatus(this.name);">' + StatusName + '</button>\n';
        chartData += '</div>\n';
    }
    jQuery('#statusOptions').append(chartData);
}

//Clear
function clearForm() {
    $('#fileUploadContianer').html('');

    $("#filesTab").addClass(["disabled"]);

    $("#btnSaveContinue").attr("disabled", "true");
    $("#btnSave").attr("disabled", "true");
    $("#btnApplyStatus").attr("disabled", "true");

    $('#inputhiddenChequeID').val('');
    $('#labeliUID').text('iUID');
    jQuery('#inputDate').val('');
    jQuery("#inputDueDate").val('');
    jQuery("#inputCreateDate").val('');

    jQuery("#inputValue").val(1);

    jQuery("#inputChequeNo").val('');

    jQuery("#inputGranteeName").val('');
    $('#inputhiddenvalidGranteeName').val('');


    var standardDiv = jQuery('#DataTabStandard');
    standardDiv.find('#textareaNotes-Standatd0').val('');
    $('#inputhiddenvalidNote').val('');

    var LangD = jQuery('#inputhiddenLangs').val();
    var LangRows = LangD.split(',');

    for (il = 0; il < LangRows.length; ++il) {

        var NodeName = LangRows[il];

        var langDiv = jQuery('#' + NodeName.toLowerCase() + 'DataTab');
        langDiv.find('#textareaNotes-Standatd0').val('');
    }

    jQuery('#SelectCycle').val("");
    $("#SelectCycle").select2().on('select2:select', function (evt) {
        $(this).attr("title", $(this).val());
    });
    jQuery('#selectedCycleOption').remove();

    $('#inputhiddenStatusID').val('');

    jQuery('#selectBank').val("");
    $("#selectBank").select2().on('select2:select', function (evt) {
        $(this).attr("title", $(this).val());
    });
    jQuery('#selectedBankOption').remove();

    jQuery('#SelectGrantee').val("");
    $("#SelectGrantee").select2().on('select2:select', function (evt) {
        $(this).attr("title", $(this).val());
    });
    jQuery('#selectedGranteeOption').remove();

    jQuery('#selectGranteeBank').val("");
    $("#selectGranteeBank").select2().on('select2:select', function (evt) {
        $(this).attr("title", $(this).val());
    });
    jQuery('#selectedGranteeBankOption').remove();

    $('#inputhiddenCheque').val('');

    setinputvalidations();

    jQuery('#tbodyStatus').html('');
    $('#btnRecordsNodetail').html('0');
    $('#btnResultOfRecordsdetail').html('0');
}

function setinputvalidations() {
    $('#inputValue').addClass(["border-danger"]);
    $('#reqValueLbl').removeClass(["d-none"]);

    $('#textareaNotes-Standatd0').addClass(["border-danger"]);

    $('#inputCreateDate').addClass(["border-danger"]);

    $('#inputDueDate').addClass(["border-danger"]);

    $('#inputGranteeName').addClass(["border-danger"]);

    jQuery('#reqGranteeQIDLbl').removeClass(["d-none"]);
    jQuery('#reqBankQIDLbl').removeClass(["d-none"]);
    //jQuery('#reqGranteeBankQIDLblstatus').removeClass(["d-none"]);
    jQuery('#reqCycleQIDLbl').removeClass(["d-none"]);
    $("#warnCycleQIDLbl").addClass(["d-none"]);
}

function clearinputvalidations() {
    $('#inputValue').removeClass(["border-danger"]);
    $('#reqValueLbl').addClass(["d-none"]);

    $('#textareaNotes-Standatd0').removeClass(["border-danger"]);

    $('#inputCreateDate').removeClass(["border-danger"]);

    $('#inputDueDate').removeClass(["border-danger"]);

    $('#inputGranteeName').removeClass(["border-danger"]);

    jQuery('#reqGranteeQIDLbl').addClass(["d-none"]);
    jQuery('#reqBankQIDLbl').addClass(["d-none"]);
    jQuery('#reqGranteeBankQIDLbl').addClass(["d-none"]);
    jQuery('#reqCycleQIDLbl').addClass(["d-none"]);
    $("#warnCycleQIDLbl").addClass(["d-none"]);
}

//inputsvalidations
$('#textareaNotes-Standatd0').on("input", function (e) {
    $('#textareaNotes-Standatd0').removeClass(["border-danger"]);
    let Notes = $(this).val();
    if (Notes !== '' || Notes !== 'undefined' || Notes !== undefined) {
        $('#inputhiddenvalidNote').val(Notes);
        checkEssentialFields();
    }
});
$('#inputGranteeName').on("input", function (e) {
    $('#inputGranteeName').removeClass(["border-danger"]);
    let GranteeName = $(this).val();
    if (GranteeName !== '' || GranteeName !== 'undefined' || GranteeName !== undefined) {
        $('#inputhiddenvalidGranteeName').val(GranteeName);
        checkEssentialFields();
    }
});
$('#inputCreateDate').change(function () { 
    $('#inputCreateDate').removeClass(["border-danger"]);
});
$('#inputDueDate').change(function () { 
    $('#inputDueDate').removeClass(["border-danger"]);
});

//checkEssentialFields
function checkEssentialFields() {
    //SelectCommands
    let GranteeQID = jQuery('#SelectGrantee').val();
    //let BankQID = jQuery('#selectBank').val();
    //let GranteeBankQID = jQuery('#selectGranteeBank').val();
    let CycleQID = jQuery('#SelectCycle').val();

    let chValue = $('#inputValue').val();
    let CreateDate = $('#inputCreateDate').val();
    let DueDate = $('#inputDueDate').val();

    let Notes = $('#inputhiddenvalidNote').val();
    let GranteeName = $('#inputhiddenvalidGranteeName').val();

    if (GranteeQID !== '' && CycleQID !== '' /*&& GranteeBankQID !== ''*/ && CreateDate !== '' && DueDate !== '' && Notes !== '' && GranteeName !== '')
    {//&& BankQID !== ''
        if (chValue !== '' || chValue !== 0 || chValue !== '0') {
            $("#btnSaveContinue").removeAttr("disabled");
            $("#btnSave").removeAttr("disabled");
        }
    }
    else {
        $("#btnSaveContinue").attr("disabled", "true");
        $("#btnSave").attr("disabled", "true");
    }

}

//Cheques_Status
// qry
function ChequesStatus_Qry(ChequeQID) {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    $("#StatusLoad").removeClass(["d-none"]);

    var cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);


    var argument = [];

    //let ChequeQID = $('#inputhiddenCheque').val();
    argument.push(ChequeQID); //ChequeQID
    argument.push(''); //SID
    argument.push(''); //AccountantQID
    argument.push(''); //BankQID
    argument.push(''); //GranteeQID
    argument.push(''); //GranteeBankQID
    argument.push(''); //ContactQID
    argument.push(''); //CurrencyQID
    argument.push(''); //CycleQID
    argument.push(''); //StatusID
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('');//Order
    argument.push('');//iAccountQID

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Gld/Cheques_Status.asmx/iGld_Cheques_Status_Sp_ViewQry";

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
                ShowChequesStatusResults(response.d);
                ShowChequesStatus(response.d);
                $("#StatusLoad").addClass(["d-none"]);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divCheques", "before");
            }
        });


}

function ShowChequesStatus(result) {
    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;

    jQuery('#tbodyStatus').html('');

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divCheques", "before");
        return;
    }  

    var rowdetails = '';
    for (c = 0; c < rows.iData.length; ++c) {

        var row = rows.iData[c];
        var ChequeQID = row["ChequeQID"];
        var SID = row["SID"];
        var StatusID = row["StatusID"];
        var StatusID_Name = row["StatusID_Name"];
        var IsFinished = row["IsFinished"];
        var StatusDate = row["StatusDate"];
        var Value = row["Value"];

        let showModalDel = "$('#delDetailModal').modal('show');";
        let showModalFinish = "$('#delFinishStatusModal').modal('show');";

        rowdetails += '<tr class="align-content-center"  id="' + ChequeQID + '-' + SID + '-tr">';

        rowdetails += '<td class="align-middle" id ="' + ChequeQID + '-' + SID + '-StatusID_NameField">' + StatusID_Name + '</td>';
        rowdetails += '<td class="align-middle" id ="' + ChequeQID + '-' + SID + '-StatusDateField">' + StatusDate + '</td>';
        rowdetails += '<td class="align-middle" id ="' + ChequeQID + '-' + SID + '-ValueField">' + Value + '</td>';

        rowdetails += '<td class="text-center">';
        //table row Controls        
        if (IsFinished === true || IsFinished === 'True')
            rowdetails += '';
        else {
            rowdetails += '<button class="btn btn-primary waves-effect waves-light btn-sm btn-circle m-2" name="' + ChequeQID + ',' + SID + '" onclick="Get_ChequesStatus(this.name);' + showModalFinish + '" type="button"><i class="ti-check-box"></i></button>';
            rowdetails += '<button class="btn btn-danger btn-sm waves-effect waves-light btn-circle m-2" name="' + ChequeQID + ',' + SID + '" onclick="Get_ChequesStatus(this.name);' + showModalDel + '" type="button"><i class="ti-trash"></i></button>';
        }
        //end table row
        rowdetails += '</td>';
        rowdetails += '</tr>';
    }
    $('#tbodyStatus').append(rowdetails);

}

function ShowChequesStatusResults(result){

    var rows = JSON.parse(result);

    var detailRecords = jQuery('#btnRecordsNodetail').html();
    jQuery('#btnRecordsNodetail').html('');
    var detailResult = jQuery('#btnResultOfRecordsdetail').html();
    jQuery('#btnResultOfRecordsdetail').html('');

    var msg = rows.iMessage;
    var cls = rows.iClass;


    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divCheques", "before");
        return;
    }
    var tRecords = rows.RecordsNo;
    var tResult = rows.ResultOfRecords;


    $('#btnRecordsNodetail').append(tRecords);
    $('#btnResultOfRecordsdetail').append(tResult);

}

function Get_ChequesStatus(argus) {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    var Argus = argus.split(',', 2);
    let ChequeQID = Argus[0];
    let SID = Argus[1];

    var cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);


    var argument = [];

    argument.push(ChequeQID); //ChequeQID
    argument.push(SID); //SID
    argument.push(''); //AccountantQID
    argument.push(''); //BankQID
    argument.push(''); //GranteeQID
    argument.push(''); //GranteeBankQID
    argument.push(''); //ContactQID
    argument.push(''); //CurrencyQID
    argument.push(''); //CycleQID
    argument.push(''); //StatusID
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('');//Order
    argument.push('');//iAccountQID

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Gld/Cheques_Status.asmx/iGld_Cheques_Status_Sp_Qry";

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
                getChequeStatus(response.d);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divCheques", "before");
            }
        });


}

function getChequeStatus(result) {
    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divCheques", "before");
        return;
    }


    for (c = 0; c < rows.iData.length; ++c) {

        var row = rows.iData[c];
        let ChequeQID = row["ChequeQID"];
        let SID = row["SID"];

        $('#inputhiddenCheque').val(ChequeQID);
        $('#inputhiddenChequesStatus').val(SID);

    }

}

//save
function ChequesStatus_Save() {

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
    // Cheques_update();
    let ChequeQID = $('#inputhiddenCheque').val();
    let SID = $('#inputhiddenChequesStatus').val();
    let event = '';

    let CycleStatus = $('#inputhiddenStatusID').val();
    var Argus = CycleStatus.split(',', 2);
    let CycleQID = Argus[0];
    let StatusID = Argus[1];

    if (SID === '') {
        argument.push(ChequeQID);//ChequeQID   0
        argument.push('');//SID   2
        event = 'Insert';

    }
    let StatusDate = jQuery('#inputDateDetail').val();
    argument.push(StatusDate); //StatusDate
    argument.push(''); //iUID
    let ChequeNo = jQuery('#inputChequeNo').val();
    argument.push(ChequeNo);//ChequeNo   
    let AccountantQID = $('#inputhiddenAccountant').val();
    argument.push(AccountantQID);//AccountantQID     5
    let ContactQID = jQuery('#SelectGrantee').val();
    argument.push(ContactQID); //ContactQID
    let GranteeBankQID = jQuery('#selectGranteeBankSTATUS').val();
    argument.push(GranteeBankQID); //GranteeBankQID
    argument.push(''); //CurrencyQID
    argument.push(''); //Exchange
    argument.push(0); //ExchangeValue
    let Value = jQuery('#inputValueDetail').val();
    if (Value === 0 || Value === '0' || Value === '')
        Value = 0;
    argument.push(Value); //Value
    argument.push(0); //LocalValue
    argument.push(''); //ValueText
    argument.push(''); //LocalValueText    
    argument.push(CycleQID); //CycleQID
    argument.push(StatusID); //StatusID
    let Notes = jQuery('#textareaDetailNotes-Standatd0').val();
    argument.push(Notes); //Notes
    //let Impact = $("input[name='RadioImpact']:checked").val();
    argument.push('D');//Impact     5
    argument.push(false); //IsFinished
    argument.push('');//iModify 51


    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);

    var srv = "";

    if (SID === '') {
        srv = "/iServices/Core/Gld/Cheques_Status.asmx/iGld_Cheques_Status_Sp_Ins";
    }
    else {
        srv = "/iServices/Core/Gld/Cheques_Status.asmx/iGld_Cheques_Status_Sp_Upd";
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
                console.log(response.d);
                ChequesStatus_Qry(ChequeQID);
                $('#accStatusList').collapse('show');
                if (event === 'Insert') AlertDissmissalText('Cheque Status Saved Successfully!', "Success", "#divCheques", "before");
                else AlertDissmissalText('Cheque Status Updated Successfully!', "Success", "#divCheques", "before");
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#addDefModal-tabs", "after");
            }
        });
}
//Clear
function clearDetailForm() {
    $('#inputhiddenChequesStatus').val('');
    jQuery('#inputDateDetail').val('');
    jQuery("#inputValueDetail").val('');
    
    var standardDiv = jQuery('#DataTabStandarddetail');
    standardDiv.find('#textareaDetailNotes-Standatd0').val('');

    var LangD = jQuery('#inputhiddenLangs').val();
    var LangRows = LangD.split(',');

    for (il = 0; il < LangRows.length; ++il) {

        var NodeName = LangRows[il];

        var langDiv = jQuery('#' + NodeName.toLowerCase() + 'DetailDataTab');
        langDiv.find('#textareaDetailNotes-Standatd0').val('');
    }

    
}

//delete
function ChequesStatus_Delete() {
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

    let ChequeQID = $('#inputhiddenCheque').val();
    let SID = $('#inputhiddenChequesStatus').val();
    argument.push(ChequeQID);//ChequeQID  
    argument.push(SID);//SID
    argument.push('');//iDeleteRelatedData
    argument.push('');//iReference


    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);

    var srv = "/iServices/Core/Gld/Cheques_Status.asmx/iGld_Cheques_Status_Sp_Del";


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
                ChequesStatus_Qry(ChequeQID);
                if (SaveResponse.includes('The DELETE statement conflicted')) AlertDissmissalText('Sorry You Cant Delete This Cheques Status, it is Already Used!', "Danger", "#divCheques", "before");
                else AlertDissmissalText('Cheque Status Deleted Successfully!', "Warning", "#divCheques", "before");
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divCheques", "before");
            }
        });

}

//Confirm
function ChequesStatus_Finish() {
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

    let ChequeQID = $('#inputhiddenCheque').val();
    let SID = $('#inputhiddenChequesStatus').val();
    argument.push(ChequeQID);//ChequeQID   0
    argument.push(SID);//SID   1


    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);

    var srv = "/iServices/Core/Gld/Cheques_Status.asmx/iGld_Cheques_Status_Sp_Finish";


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
                ChequesStatus_Qry(ChequeQID);
                AlertDissmissalText("Cheque Status Marked Finished Successfully!", "Success", "#divTransactions", "before");
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divTransactions", "before");
            }
        });
}

//init
function InitCheques() {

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
                GetCurrentAccountant();
                GenrateLangTabs();
                jQuery('#divShowProgress').remove();
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#loginform", "before");
                jQuery('#divShowProgress').remove();
            }
        });

}

function GenrateLangTabs() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    var cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);
    var data = { Credential: arr };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Lang/TableLocalizations.asmx/GenrateLangTabs";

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
                ShowLanguage(response.d);
                ShowLanguageDetail(response.d);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divCheques", "before");
            }
        });
}