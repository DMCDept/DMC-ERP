jQuery(window).ready(
    function () {
        InitElement();
    }
);

//Save
function Elements_Save() {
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

    let iQID = $('#inputhiddenElement').val();
    let event = '';

    if (iQID === '') {
        argument.push('');//iQID   0
        event = 'Insert';
    }
    else {
        argument.push(iQID);//iQID  0
        argument.push(iQID);//iQIDOld 1
        event = 'Update';
    }

    var standardDiv = jQuery('#DataTabStandard');
    

    let iUID = jQuery('#inputiUID').val();
    argument.push(iUID);//iUID    2
       

    var Name = standardDiv.find('#inputName').val();
    argument.push(Name);//Name     3

    var Description = standardDiv.find('#textareaDescription').val();
    argument.push(Description);//Description     4

    let Impact = jQuery('#SelectImpact').val();
    argument.push(Impact); //Impact    5    

    let Fixed = '';
    if ($("#checkboxFixed").is(':checked'))
        Fixed = true;
    else
        Fixed = false;
    argument.push(Fixed);//Fixed    6

    let Overwrite = '';
    if ($("#checkboxOverwrite").is(':checked'))
        Overwrite = true;
    else
        Overwrite = false;
    argument.push(Overwrite);//Overwrite    7

    let Balance = '';
    if ($("#checkboxBalance").is(':checked'))
        Balance = true;
    else
        Balance = false;
    argument.push(Balance);//Balance    8

    let TypeQID = jQuery('#SelectType').val();   
    argument.push(TypeQID); //TypeQID     9
    getTypeName(TypeQID);
    
    let CurrencyQID = jQuery('#SelectCurrency').val();
    argument.push(CurrencyQID); //CurrencyQID    10
    getCurrencyName(CurrencyQID);

    let PayrollQID = jQuery('#SelectPayroll').val();
    argument.push(PayrollQID); //PayrollQID     11
    getPayrollName(PayrollQID);


    let Value = jQuery('#inputValue').val();
    argument.push(Value);//Value    12

    let Formula = jQuery('#inputFormula').val();
    argument.push(Formula);//Formula    13   

    let Activity = '';
    if ($("#checkboxActivity").is(':checked'))
        Activity = true;
    else
        Activity = false;
    argument.push(Activity);//Activity    14

    let Payroll = '';
    if ($("#checkboxPayroll").is(':checked'))
        Payroll = true;
    else
        Payroll = false;
    argument.push(Payroll);//Payroll    15

    let Employee = '';
    if ($("#checkboxEmployee").is(':checked'))
        Employee = true;
    else
        Employee = false;
    argument.push(Employee);//Employee    16

    let Loan = '';
    if ($("#checkboxLoan").is(':checked'))
        Loan = true;
    else
        Loan = false;
    argument.push(Loan);//Loan    17


    let Order = jQuery('#inputOrder').val();
    argument.push(Order);//Order    18

    let Active = '';
    if ($("#checkboxActive").is(':checked'))
        Active = true;
    else
        Active = false;
    argument.push(Active);//Active    19   

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);

    var srv = "";

    if (iQID === '') {
        srv = "/iServices/Core/HR-Sal/Elements.asmx/iHrS_Elements_Sp_Ins";
    }
    else {
        srv = "/iServices/Core/HR-Sal/Elements.asmx/iHrS_Elements_Sp_Upd";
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
                //saveTableLocalizations(response.d);
                if (iQID === '') { ShowNewElement(response.d); }
                else { UpdateElementRow(argument); }
                clearForm();
                if (event === 'Insert') AlertDissmissalText('Element Saved Successfully!', "Success", "#divElement", "before");
                else AlertDissmissalText('Element Updated Successfully!', "Success", "#divElement", "before");
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divElement", "before");
            }
        });
}

//PayrollQID
function getPayrollName(PayrollQID) {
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
    argument.push(PayrollQID);//iQID   
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/HR-Sal/Payrolls.asmx/iHrS_Payrolls_Sp_Qry";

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
                initPayrollName(response.d);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divElement", "before");
            }
        });


}

function initPayrollName(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divElement", "before");
        return;
    }

    let stringRow = JSON.stringify(rows.iData[0]);
    let row = JSON.parse(stringRow);


    var PayrollQID = row["iQID"];
    var PayrollQID_Name = row["Name"];

    $('#inputhiddenPayrollQID_Name').val(PayrollQID_Name);
}

//TypeQID
function getTypeName(TypeQID) {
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
    argument.push(TypeQID);//iQID  
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/HR-Sal/Element_Types.asmx/iHrS_Element_Types_Sp_Qry";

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
                initTypeName(response.d);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divElement", "before");
            }
        });


}

function initTypeName(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divElement", "before");
        return;
    }

    let stringRow = JSON.stringify(rows.iData[0]);
    let row = JSON.parse(stringRow);


    var TypeQID = row["iQID"];
    var TypeQID_Name = row["Name"];

    $('#inputhiddenTypeQID_Name').val(TypeQID_Name);
}

//CurrencyQID
function getCurrencyName(CurrencyQID) {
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
    argument.push(CurrencyQID);//iQID  
    argument.push('');//CountryQID  
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Bas/Currencies.asmx/iBas_Currencies_Sp_Qry";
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
                initCurrencyName(response.d);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divElement", "before");
            }
        });


}

function initCurrencyName(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divElement", "before");
        return;
    }

    let stringRow = JSON.stringify(rows.iData[0]);
    let row = JSON.parse(stringRow);


    var CurrencyQID = row["iQID"];
    var CurrencyQID_Name = row["Name"];

    $('#inputhiddenCurrencyQID_Name').val(CurrencyQID_Name); 
}


function ShowNewElement(result) {

    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divElement", "before");
        return;
    }


    var rownumber = '*';

    var newrowdetails = '';

    formLbl = "$('#FormLbl').text('Update');";

    for (c = 0; c < rows.iData.length; ++c) {

        var row = rows.iData[c];
        var iQID = row["iQID"];
        var iUID = row["iUID"];
        var Name = row["Name"];
        var TypeQID = row["TypeQID"];
        var TypeQID_Name = row["TypeQID_Name"];
        var Impact = row["Impact"];

        newrowdetails += '<tr class="align-content-center bg-info text-white"  id="' + iQID + '-tr">';
        newrowdetails += '<td class="text-nowrap text-center align-middle" scope="row">' + rownumber + '</td>';

        newrowdetails += '<td class="align-middle" id ="' + iQID + '-iUIDField">' + iUID + '</td>';
        newrowdetails += '<td class="align-middle" id ="' + iQID + '-NameField">' + Name + '</td>';
        newrowdetails += '<td class="align-middle" id ="' + iQID + '-TypeQID_NameField">' + TypeQID_Name + '</td>';
        
        newrowdetails += '<td>';
        //table row Controls
        newrowdetails += '<a class="btn btn-info waves-effect waves-light btn-sm btn-circle m-2" name="' + iQID + '" onclick="Elements_View(' + "'ViewCick'" + ', this.name);' + formLbl + '" data-toggle="modal" data-target=".bs-addDef-modal-lg"><i class="ti-pencil-alt"></i></a>';
        newrowdetails += '<button class="btn btn-danger btn-sm waves-effect waves-light btn-circle m-2" data-toggle="modal" name="' + iQID + '" onclick="Elements_View(' + "'DeleteCick'" + ', this.name);" data-target="#delDefModal" data-whatever="@mdo" type="button"><i class="ti-trash"></i></button>';
        //end table row
        newrowdetails += '</td>';
        newrowdetails += '</tr>';

    }

    $('#tbodyElement').prepend(newrowdetails);

}

function UpdateElementRow(data) {

    let stringifyrow = JSON.stringify(data);

    let row = JSON.parse(stringifyrow);

    let iQID = row[0];

    $('#inputhiddenElement').val(iQID);
    var UpdRow = jQuery('#' + iQID + '-tr');

    let iUID = row[2];
    let Name = row[3];
    let Impact = row[5];
    let TypeQID = row[9];
    let TypeQID_Name = $('#inputhiddenTypeQID_Name').val();
    
    UpdRow.find('#' + iQID + '-iUIDField').text(iUID);
    UpdRow.find('#' + iQID + '-NameField').text(Name);
    UpdRow.find('#' + iQID + '-TypeQID_NameField').text(TypeQID_Name);
    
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


    var iQID = $('#inputhiddenElement').val();

    var langArgu = [];

    let ObjectName = '[iHrS].[Elements]';
    langArgu.push(ObjectName);//iQID

    let Keys = 'iQID=' + iQID;
    langArgu.push(Keys);//

   
    var LangD = jQuery('#inputhiddenLangs').val();
    var LangRows = LangD.split(',');

    for (il = 0; il < LangRows.length; ++il) {

        var NodeName = LangRows[il];

        var langDiv = jQuery('#' + NodeName.toLowerCase() + 'DataTab');

        var LangName = langDiv.find('#inputName').val();
        var LangDescription = langDiv.find('#textareaDescription').val();


        let Langs = 'Langs:' + NodeName;
        langArgu.push(Langs);//

        if (LangName !== '') {
            Field = 'Name|' + LangName;
            langArgu.push(Field);
        }

        if (LangDescription !== '') {
            Field = 'Description|' + LangDescription;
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
                if (SaveResponse.includes('0')) AlertDissmissalText('Element Localizations Was Not Saved!', "Danger", "#divElement", "before");
                else AlertDissmissalText('Element Localizations Saved Successfully!', "Success", "#divElement", "before");
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divElement", "before");
            }
        });
}

//Delete
function Elements_Delete() {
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


    let iQID = $('#inputhiddenElement').val();


    argument.push(iQID);//iQID  
    argument.push(''); //iDeleteRelatedData
    argument.push(''); //iReference


    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);

    var srv = "/iServices/Core/HR-Sal/Elements.asmx/iHrS_Elements_Sp_Del";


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
                $('#inputhiddenElement').val('');
                let SaveResponse = response.d;
                if (SaveResponse.includes('The DELETE statement conflicted')) AlertDissmissalText('Sorry You Cant Delete This Element, it is Already Used!', "Danger", "#divElement", "before");
                else {
                    Elements_Qry('Search');
                    AlertDissmissalText('Element Deleted Successfully!', "Warning", "#divElement", "before");
                }
               
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divElement", "before");
            }
        });

}

function DeleteElement(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divElement", "before");
        return;
    }

    let stringRow = JSON.stringify(rows.iData[0]);
    let row = JSON.parse(stringRow);

    var iQID = row["iQID"];
    $('#inputhiddenElement').val(iQID);

}

//Qry
function Elements_Qry(event) {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    $("#ElementsLoad").removeClass(["d-none"]);

    var cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);


    var argument = [];
    argument.push('');//iQID 
    argument.push('');//TypeQID 
    argument.push('');//CurrencyQID 
    argument.push('');//PayrollQID 
    argument.push('');//iAccountQID
    argument.push('');//Top
    argument.push('');//Where
    let Keyword = jQuery('#inputSearch').val();
    argument.push(Keyword);//Keyword
    argument.push('');//Order
    

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/HR-Sal/Elements.asmx/iHrS_Elements_Sp_Qry";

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
                if (event === 'load') {
                    ShowLanguage(response.d);
                }
                ShowElementResults(response.d);
                ShowElement(response.d);
                $("#ElementsLoad").addClass(["d-none"]);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divElement", "before");
            }
        });


}

function ShowElementResults(result) {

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
        AlertDissmissalText(msg, cls, "#divElement", "before");
        return;
    }

    var tRecordsNo = rows.TotalRecordsNo;
    var tRecords = rows.RecordsNo;
    var tResult = rows.ResultOfRecords;


    $('#btnTotalRecordsNo').append(tRecordsNo);
    $('#btnRecordsNo').append(tRecords);
    $('#btnResultOfRecords').append(tResult);

}

function ShowElement(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;
    jQuery('#tbodyElement').html('');

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divElement", "before");
        return;
    }
    formLbl = "$('#FormLbl').text('Update');";

    //if (rows.iData.length !== 0) {
    //    $("#SelectPayroll").removeAttr("disabled");
    //}

    //if (rows.iData.length !== 0) {
    //     $("#SelectType").removeAttr("disabled");
    //}
    
    //if (rows.iData.length !== 0) {
    //     $("#SelectCurrency").removeAttr("disabled");
    //}


    var rownumber = 1;


    var rowdetails = '';
    for (c = 0; c < rows.iData.length; ++c) {

        var row = rows.iData[c];
        var iQID = row["iQID"]; 
        var iUID = row["iUID"];
        var Name = row["Name"];
        var Impact = row["Impact"];
        var TypeQID = row["TypeQID"];
        var TypeQID_Name = row["TypeQID_Name"];
             


        rowdetails += '<tr class="align-content-center" id="' + iQID + '-tr">';
        rowdetails += '<td class="text-nowrap text-center align-middle" scope="row">' + rownumber + '</td>';

        rowdetails += '<td class="align-middle" id ="' + iQID + '-iUIDField">' + iUID + '</td>';
        rowdetails += '<td class="align-middle" id ="' + iQID + '-NameField">' + Name + '</td>';
        rowdetails += '<td class="align-middle" id ="' + iQID + '-TypeQID_NameField">' + TypeQID_Name + '</td>';
        rowdetails += '<td>';

        //table row Controls
        rowdetails += '<a class="btn btn-info waves-effect waves-light btn-sm btn-circle m-2" name="' + iQID + '" onclick="Elements_View(' + "'ViewCick'" + ', this.name);' + formLbl + '" data-toggle="modal" data-target=".bs-addDef-modal-lg"><i class="ti-pencil-alt"></i></a>';
        rowdetails += '<button class="btn btn-danger btn-sm waves-effect waves-light btn-circle m-2" data-toggle="modal" name="' + iQID + '" onclick="Elements_View(' + "'DeleteCick'" + ', this.name);" data-target="#delDefModal" data-whatever="@mdo" type="button"><i class="ti-trash"></i></button>';
        //end table row
        rowdetails += '</td>';

        rownumber++;
        rowdetails += '</tr>';
    }
    $('#tbodyElement').append(rowdetails);

}

function ShowLanguage(result) {
    var rows = jQuery.parseJSON(result);

    var cls = rows.iClass;
    var LanguageList = jQuery('#ulLanguages').html();
    var LanguageContent = jQuery('#langtabContent').html();


    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divElement", "after");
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

//View
function Elements_View(event, iQID) {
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
    argument.push('');//TypeQID 
    argument.push('');//CurrencyQID 
    argument.push('');//PayrollQID 
    argument.push('');//iAccountQID
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('');//Order
   

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/HR-Sal/Elements.asmx/iHrS_Elements_Sp_Qry";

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
                    ViewElement(response.d);
                    ViewSelectCommands(response.d);
                    //viewTableLocalizations(response.d);
                }
                if (event === 'DeleteCick')
                    DeleteElement(response.d);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divElement", "before");
            }
        });


} 

function ViewElement(result) {
    var rows = JSON.parse(result); 

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divElement", "before");
        return;
    }

    let stringRow = JSON.stringify(rows.iData[0]);
    let row = JSON.parse(stringRow);

      
    var iQID = row["iQID"];
    var iUID = row["iUID"];
    var Name = row["Name"];
    var Description = row["Description"];
    var Impact = row["Impact"];
    var Fixed = row["Fixed"];
    var Overwrite = row["Overwrite"];
    var Balance = row["Balance"];
    var TypeQID = row["TypeQID"];
    let CurrencyQID = row["CurrencyQID"];
    let PayrollQID = row["PayrollQID"];
    let EValue = row["Value"];
    let Formula = row["Formula"];
    let Activity = row["Activity"];
    let Payroll = row["Payroll"];
    let Employee = row["Employee"];
    let Loan = row["Loan"];
    let Order = row["Order"];
    let Active = row["Active"];
    var iAccountQID = row["iAccountQID"];
    var TypeQID_Name = row["TypeQID_Name"];
    var CurrencyQID_Name = row["CurrencyQID_Name"];
    var PayrollQID_Name = row["PayrollQID_Name"];
    var iEntry = row["iEntry"];
    var iEntryTime = row["iEntryTime"];
    var iEntrySystem = row["iEntrySystem"];
    var iEntryDevice = row["iEntryDevice"];
    var iModify = row["iModify"];
    var iModifyTime = row["iModifyTime"];
    var iModifySystem = row["iModifySystem"];
    var iModifyDevice = row["iModifyDevice"];

    $('#inputhiddenElement').val(iQID);
    $('#inputhiddenPayrollQID_Name').val(PayrollQID_Name);
    $('#inputhiddenTypeQID_Name').val(TypeQID_Name);
    $('#inputhiddenCurrencyQID_Name').val(CurrencyQID_Name);
    

    var standardDiv = jQuery('#DataTabStandard');
    var basicDiv = jQuery('#basictab');

    //basictab    
    basicDiv.find('#inputiUID').val(iUID);
    basicDiv.find('#SelectImpact').val(Impact);
    basicDiv.find('#inputValue').val(EValue);
    basicDiv.find('#inputFormula').val(Formula);
    basicDiv.find('#inputOrder').val(Order);    
    standardDiv.find('#inputName').val(Name);
    standardDiv.find('#textareaDescription').val(Description);
       
    $("#inputPayrollLbl").addClass(["d-none"]);
    $("#inputTypeLbl").addClass(["d-none"]);
    $("#inputCurrencyLbl").addClass(["d-none"]);

    if (Fixed === true || Fixed === 'True')
        $("#checkboxFixed").prop("checked", true);
    else
        $("#checkboxFixed").prop("checked", false);


    if (Overwrite === true || Overwrite === 'True')
        $("#checkboxOverwrite").prop("checked", true);
    else
        $("#checkboxOverwrite").prop("checked", false);


    if (Balance === true || Balance === 'True')
        $("#checkboxBalance").prop("checked", true);
    else
        $("#checkboxBalance").prop("checked", false);

    if (Activity === true || Activity === 'True')
        $("#checkboxActivity").prop("checked", true);
    else
        $("#checkboxActivity").prop("checked", false);

    if (Payroll === true || Payroll === 'True')
        $("#checkboxPayroll").prop("checked", true);
    else
        $("#checkboxPayroll").prop("checked", false);

    if (Employee === true || Employee === 'True')
        $("#checkboxEmployee").prop("checked", true);
    else
        $("#checkboxEmployee").prop("checked", false);

    if (Loan === true || Loan === 'True')
        $("#checkboxLoan").prop("checked", true);
    else
        $("#checkboxLoan").prop("checked", false);

    if (Active === true || Active === 'True')
        $("#checkboxActive").prop("checked", true);
    else
        $("#checkboxActive").prop("checked", false);

    
  
    //systemtab
    jQuery('#labeliQID').text(iQID);
    jQuery('#labelTypeQID').text(TypeQID);
    jQuery('#labelCurrencyQID').text(CurrencyQID);
    jQuery('#labelPayrollQID').text(PayrollQID);

   
    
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
        AlertDissmissalText(msg, cls, "#divElement", "before");
        return;
    }

    let stringRow = JSON.stringify(rows.iData[0]);
    let row = JSON.parse(stringRow);


    var PayrollQID = row["PayrollQID"];
    var TypeQID = row["TypeQID"];
    var CurrencyQID = row["CurrencyQID"];
    var PayrollQID_Name = row["PayrollQID_Name"];
    var TypeQID_Name = row["TypeQID_Name"];
    var CurrencyQID_Name = row["CurrencyQID_Name"];



    let payrolloption = '<option id="selectedpayrolloption" value="' + PayrollQID + '"  disapled>' + PayrollQID_Name + '</option>\n';
    jQuery('#SelectPayroll').append(payrolloption);
    jQuery('#SelectPayroll').val(PayrollQID);
    $("#SelectPayroll").select2().on('select2:select', function (evt) {
        $(this).attr("title", $(this).val());
    });

    //let payrolloption = '<optgroup id="selectedpayrolloption" label="Selected Payroll">\n';
    //    payrolloption += '<option value="' + PayrollQID + '">' + PayrollQID_Name + '</option>\n';
    //    payrolloption += '</optgroup>';
    //    jQuery('#SelectPayroll').prepend(payrolloption);
    //    jQuery('#SelectPayroll').val(PayrollQID);
    //    $("#SelectPayroll").select2().on('select2:select', function (evt) {
    //        $(this).attr("title", $(this).val());
    //    });
       
    let typeoption = '<option id="selectedtypeoption" value="' + TypeQID + '"  disapled>' + TypeQID_Name + '</option>\n';
    jQuery('#SelectType').append(typeoption);
    jQuery('#SelectType').val(TypeQID);
    $("#SelectType").select2().on('select2:select', function (evt) {
        $(this).attr("title", $(this).val());
    });

    //let typeoption = '<optgroup id="selectedtypeoption" label="Selected Type">\n';
    //    typeoption += '<option value="' + TypeQID + '">' + TypeQID_Name + '</option>\n';
    //    typeoption += '</optgroup>';
    //    jQuery('#SelectType').prepend(typeoption);
    //    jQuery('#SelectType').val(TypeQID);
    //    $("#SelectType").select2().on('select2:select', function (evt) {
    //        $(this).attr("title", $(this).val());
    //    });

    let currencyoption = '<option id="selectedcurrencyoption" value="' + CurrencyQID + '"  disapled>' + CurrencyQID_Name + '</option>\n';
    jQuery('#SelectCurrency').append(currencyoption);
    jQuery('#SelectCurrency').val(CurrencyQID);
    $("#SelectCurrency").select2().on('select2:select', function (evt) {
        $(this).attr("title", $(this).val());
    });

    //let currencyoption = '<optgroup id="optgroupselectedcurrencyoptions" label="Selected Currency">\n';
    //    currencyoption += '<option value="' + CurrencyQID + '">' + CurrencyQID_Name + '</option>\n';
    //    currencyoption += '</optgroup>';
    //    jQuery('#SelectCurrency').prepend(currencyoption);
    //    jQuery('#SelectCurrency').val(CurrencyQID);
    //    $("#SelectCurrency").select2().on('select2:select', function (evt) {
    //        $(this).attr("title", $(this).val());
    //    });
    
}

function viewTableLocalizations(result) {

    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;


    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divElement", "before");
        return;
    }

    let ElementiQID = $('#inputhiddenElement').val();
    let ObjectName = '[iHrS].[Elements]';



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


        if (ColumnName === 'Name')
            langDiv.find('#inputName').val(DataText);

        if (ColumnName === 'Description')
            langDiv.find('#textareaDescription').val(DataText);

    }


}

//Clear
function clearForm() {
    var basicDataDiv = jQuery('#basictab');

    basicDataDiv.find('#inputiUID').val("");
    basicDataDiv.find('#SelectImpact').val("E");
    basicDataDiv.find('#inputValue').val(0);
    basicDataDiv.find('#inputFormula').val("");
    basicDataDiv.find('#inputOrder').val(0);
    $("#checkboxFixed").prop("checked", false);
    $("#checkboxOverwrite").prop("checked", false);
    $("#checkboxBalance").prop("checked", false);
    $("#checkboxActivity").prop("checked", false);
    $("#checkboxPayroll").prop("checked", false);
    $("#checkboxEmployee").prop("checked", false);
    $("#checkboxLoan").prop("checked", false);
    $("#checkboxActive").prop("checked", false);
    
   
    $("#SelectPayroll").val($("#SelectPayroll option:first").val());
    $("#SelectPayroll").trigger('change');
    jQuery('#selectedpayrolloption').remove();   
    $("#inputPayrollLbl").removeClass(["d-none"]); 

    $("#SelectType").val($("#SelectType option:first").val());
    $("#SelectType").trigger('change');
    jQuery('#selectedtypeoption').remove();      
    $("#inputTypeLbl").removeClass(["d-none"]); 

    $("#SelectCurrency").val($("#SelectCurrency option:first").val());
    $("#SelectCurrency").trigger('change');
    jQuery('#selectedcurrencyoption').remove();   
    $("#inputCurrencyLbl").removeClass(["d-none"]); 

      
    var standardDiv = jQuery('#DataTabStandard');
    standardDiv.find('#inputName').val("");
    standardDiv.find('#textareaDescription').val("");

    var LangD = jQuery('#inputhiddenLangs').val();
    var LangRows = LangD.split(',');

    for (il = 0; il < LangRows.length; ++il) {

        var NodeName = LangRows[il];

        var langDiv = jQuery('#' + NodeName + 'DataTab');
        langDiv.find('#inputName').val('');
        langDiv.find('#textareaDescription').val('');
    }

    $('#inputhiddenElement').val('');
}

//init
function InitElement() {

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
                Elements_Qry('load');
                jQuery('#divShowProgress').remove();
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#loginform", "after");
                jQuery('#divShowProgress').remove();
            }
        });

}

