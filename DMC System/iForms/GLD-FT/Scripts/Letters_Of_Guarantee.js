jQuery(window).ready(
    function () {
        InitLettersOfGuarantee();
        
    }
);      

//LG
//show grid
function LG_Qry() {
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
    argument.push('');//iQID
    argument.push('');//AccountantQID

    let BankQIDSearch = $('#BankQIDSearch option:selected').val();
    if (BankQIDSearch != null && BankQIDSearch != "undefined" && BankQIDSearch != 'Select')
        argument.push(BankQIDSearch);//BankQID
    else
        argument.push('');//BankQID
    
    argument.push('');//GranteeQID


    let ContactQID = $('#ContactQID option:selected').val();
    if (ContactQID != null && ContactQID != "undefined" && ContactQID != 'Select')
        argument.push(ContactQID);//Contaact
    else
        argument.push('');//Contaact

    argument.push('');//ContactQID
    argument.push('');//CurrencyQID

    argument.push('');//Top

    ///////////////where/////////////
    var where = '';

    let currentDatefrom = $('#inputDatefromfilter').val();//Where
    //let currentDatefrom = DatefromSplit[2] + '-' + DatefromSplit[0] + '-' + DatefromSplit[1];

    let currentDateTo = $('#inputDateTofilter').val();//Where
   // let currentDateTo = DatetoSplit[2] + '-' + DatetoSplit[0] + '-' + DatetoSplit[1];

    if (currentDatefrom != null && currentDatefrom != "undefined" && currentDatefrom != '' && currentDatefrom != "undefined//undefined" && currentDateTo != "undefined--undefined") {
        if (where != '')
            where += ' AND Date >= \'' + currentDatefrom + '\''; 
           //where += 'AND Date >= '
        else
            where = 'Date >= \'' + currentDatefrom + '\'';
    }

    if (currentDateTo != null && currentDateTo != "undefined" && currentDateTo != '' && currentDateTo != "undefined//undefined" && currentDateTo != "undefined--undefined") {
        if (where != '')
            where += ' AND Date <= \'' + currentDateTo + '\'';
        else
            where = 'Date <= \'' + currentDateTo + '\'';
    }

    if (where !== '')
        argument.push(where);
    else
        argument.push('');//Where

    /////////////////where/////////

    let Keyword = $('#inputKeyword').val();//Keyword
    if (Keyword == null || Keyword == "undefined" || Keyword == "")
        argument.push('');
    else
        argument.push(Keyword);

    argument.push('');//order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Gld/LG/Letters_Of_Guarantee.asmx/iGld_Letters_Of_Guarantee_Qry";
    ShowProgressSmall("#divtableAccounts");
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

                ShowLG(response.d);
                jQuery('#divShowProgress').remove();
            },
            error: function (response, status, err) {
                AlertDissmissalText(err.responseJSON.Message, "Danger", "#divLettersOfGuarantee", "before");
                jQuery('#divShowProgress').remove();
            }
        });
}
function ShowLG(result) {
    //document.write(result);
    var rows = jQuery.parseJSON(result);


    var msg = rows.iMessage;
    var cls = rows.iClass;
    //var Policy = jQuery('#divPoliciesPanel').html();
    //jQuery('#divPolicies').html('');


    jQuery('#tbodyLG').html('');

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divLettersOfGuarantee", "before");
        return;
    }

    var htmlrow = '';

    for (i = 0; i < rows.iData.length; ++i) {

        var row = rows.iData[i];
        var iQID = row["iQID"];
        var iUID = row["iUID"];
        var LetterNo = row["LetterNo"];
        var BankQID_Name = row["BankQID_Name"];
        var Date = row["Date"];
        var Value = row["Value"]
        var GranteeName = row["GranteeName"];
        var iAccountQID = row["iAccountQID"];

        $('#inputhiddeniAccountQID').val(iAccountQID);

        htmlrow += '<tr style="color:MediumSeaGreen" id="trLG_' + iQID + '">';
        htmlrow += '<td>' + (i + 1) + '</td>';
        htmlrow += '<td>' + iUID + '</td>';
        htmlrow += '<td>' + LetterNo + '</td>';
        htmlrow += '<td>' + BankQID_Name + '</td>';
        htmlrow += '<td>' + Date + '</td>';
        htmlrow += '<td>' + Value + '</td>';
        htmlrow += '<td>' + GranteeName + '</td>';
        htmlrow += '<td>' + ('<button type="button" data-toggle="modal" name="' + iQID + '" onclick="LG_View(' + "'getLGData'" + ', this.name); CycleStatus_Qry();" class="btn btn-info waves-effect waves-light btn-sm btn-circle m-2" class="close" data-dismiss="modal" style="width:40%;border-radius:5px"><i class="ti-pencil-alt"></i></button>' +
            '<button type="button" name="' + iQID + '" onclick="LG_View(' + "'DeleteLG'" + ', this.name);" class="btn btn-danger btn-sm waves-effect waves-light btn-circle m-2" style="width:40%;border-radius:5px"><i class="ti-trash"></i></button>') +
            '</td>';
        htmlrow += '</tr>';

    }

    jQuery('#tbodyLG').html(htmlrow);

}

function checkSaveOrUpdate() {
    let checkIQID = $('#labelQID').text();

    let SelectCycle = $("#SelectCycle").val();
    let inputLetterNo = $("#inputLetterNo").val();
    let inputValue = $("#inputValue").val();
    let selectBank = $("#selectBank").val();

    if (checkIQID === null || checkIQID === undefined || checkIQID === "") {
        if (SelectCycle === null || SelectCycle === undefined || SelectCycle === "" || SelectCycle === "Select") {
            
            AlertDissmissalText("Select Cycle", "Warning", "#divShow", "before");
            return;
        }
        else if (inputLetterNo === null || inputLetterNo === undefined || inputLetterNo === "") {
            AlertDissmissalText("Select LetterNo", "Warning", "#divShow", "before");
            return;
        }
        else if (inputValue === null || inputValue === undefined || inputValue === "" || inputValue <= 0) {
           
            AlertDissmissalText("Select Value", "Warning", "#divShow", "before");
            return;
        }

        else if (selectBank === null || selectBank === undefined || selectBank === "" || selectBank === "Select") {
            AlertDissmissalText("Select Bank", "Warning", "#divShow", "before");
            return;
        }

        else
        {
            LG_Save();
        }
       
        
    }
    else {
        LG_update();
    }
}
function LG_View(event, iQID) {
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
    argument.push(iQID);//iQID
    argument.push('');//AccountantQID
    argument.push('');//BankQID
    argument.push('');//GranteeQID
    argument.push('');//ContactQID
    argument.push('');//CurrencyQID

    argument.push('');//Top
    argument.push('');//where
    argument.push('');//keyword 
    argument.push('');//order
    argument.push('');
    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Gld/LG/Letters_Of_Guarantee.asmx/iGld_Letters_Of_Guarantee_Qry";
    ShowProgressSmall("#divtableAccounts");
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

                if (event === "DeleteLG")  
                    DeleteLG(response.d);
                else
                    getLGData(response.d);
                    LGStatus(response.d);
                    

            },
            error: function (response, status, err) {
                AlertDissmissalText(err.responseJSON.Message, "Danger", "#divLettersOfGuarantee", "before");
                jQuery('#divShowProgress').remove();
            }
        });
}

//Save
function LG_Save() {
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

    let ID = $('#inputiUID').val();//IUID
    if (ID == null || ID == "undefined" || ID == "")
        argument.push('');
    else
        argument.push(ID);//IUID


    let LetterNo = $('#inputLetterNo').val();//Lettervo
    argument.push(LetterNo);//LetterNo

    let AccountantQID = $('#inputhiddenAccountantQID').val();
    argument.push(AccountantQID);

    //argument.push('');//AccountantQID

    let inputBank = $('#selectBank  option:selected').val()//BankQID
    argument.push(inputBank);//BankQID

    argument.push('');//GranteeQID
    let ContactName = $('#inputContactName').val();//inputContactName
    if (ContactName == null || ContactName == "undefined" || ContactName == "")
        argument.push('');//GranteeName
    else
        argument.push(ContactName);

    let inputContact = $('#selectContact  option:selected').val()//inputCurrencyQID
    argument.push(inputContact);//ContactQID

    let areaNotes = $('#textareaNotes').val();//Reasons
    if (areaNotes == null || areaNotes == "undefined" || areaNotes == "")
        argument.push('');
    else
        argument.push(areaNotes);//Reasons

    argument.push('');//ReferenceQID

    let inputCurrencyQID = $('#selectCurrencyB  option:selected').val()//inputCurrencyQID
    if (inputCurrencyQID == null || inputCurrencyQID == "undefined" || inputCurrencyQID == 'Select')
        argument.push('');
    else
        argument.push(inputCurrencyQID);


    argument.push('');//Exchange
    argument.push('1');//ExchangeValue

    let Value = $('#inputValue').val();//Value
    if (Value == null || Value == "undefined" || Value == "")
        argument.push('');
    else
        argument.push(Value);//Value


    let LocalValue = $('#inputLocalValue').val();//LocalValue
    if (LocalValue == null || LocalValue == "undefined" || LocalValue == "")
        argument.push('');
    else
        argument.push(LocalValue);//LocalValue


    let ValueText = $('#inputValueText').val();//inputValueText
    if (ValueText == null || ValueText == "undefined" || ValueText == "")
        argument.push('');
    else
        argument.push(ValueText);//inputValueText

    let LocalValueText = $('#inputLocalValueText').val();//LocalValueText
    if (LocalValueText == null || LocalValueText == "undefined" || LocalValueText == "")
        argument.push('');
    else
        argument.push(ValueText);//LocalValueText


    let RequestDate = jQuery('#inputDate').val(); //RequestDate
    argument.push(RequestDate);

    let Date = jQuery('#inputDate').val(); //Date
    argument.push(Date);

    let EndDate = jQuery('#inputEndDate').val(); //EndDate
    argument.push(EndDate);


    let CycleQID = $('#SelectCycle  option:selected').val()//CycleQID
    argument.push(CycleQID);//CycleQID


    argument.push('1');//StatusID

    argument.push('');//notes

    argument.push('');//ImageURL
    argument.push('D');//Impact
    argument.push(false);//IsFinished
    argument.push('');//iAccountQID
    argument.push('');//iEntry
    argument.push('');//iEntryTime
    argument.push('');//iEntrySystem
    argument.push('');//iEntryDevice
    argument.push(''); //iUser



    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Gld/LG/Letters_Of_Guarantee.asmx/iGld_Letters_Of_Guarantee_Ins";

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
                alert("letter No: " + LetterNo + " added");
                
            },
            error: function (response, status, err) {
                AlertDissmissalText(err.responseJSON.Message, "Danger", "#divLettersOfGuarantee", "before");
            }
        });
}

//update
function getLGData(result) {
    var rows = jQuery.parseJSON(result);


    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divLettersOfGuarantee", "before");
        return;
    }

    var htmlrow = '';

    var row = rows.iData[0];

    var iQID = row.iQID
    var iUID = row.iUID
    var LetterNo = row.LetterNo
    var AccountantQID = row.AccountantQID
    var BankQID = row.BankQID
    var GranteeQID = row.GranteeQID
    var GranteeName = row.GranteeName
    var ContactQID = row.ContactQID
    //var Reasons = row.Reasons
    //var ReferenceQID = row.ReferenceQID
    var CurrencyQID = row.CurrencyQID
    //var Exchange = row.Exchange
    //var ExchangeValue = row.ExchangeValue
    var Value = row.Value
    var LocalValue = row.LocalValue
    var res = Value.replace(",", "");
    var V = parseFloat(res);
    var ValueText = row.ValueText
    var LocalValueText = row.LocalValueText
    var RequestDate = row.RequestDate
    var Date = row.Date
    var EndDate = row.EndDate
    var CycleQID = row.CycleQID
    var Reasons = row.Reasons
    //var StatusID = row.StatusID
    //var Notes = row.Notes
    //var ImageURL = row.ImageURL
    //var Impact = row.Impact
    //var IsFinished = row.IsFinished
    var iAccountQID = row.iAccountQID
    //var iEntry = row.iEntry
    //var iEntryTime = row.iEntryTime
    //var iEntrySystem = row.iEntrySystem
    //var iEntryDevice = row.iEntryDevice
    //var iModify = row.iModify
    //var iModifyTime = row.iModifyTime
    //var iModifySystem = row.iModifySystem
    //var iModifyDevice = row.iModifyDevice
    //var ContactQID_Name = row.ContactQID_Name

    $("#filesTab").removeClass(["disabled"]);

    $('#fileUploadContianer').html('');
    let path = window.location.href.split('/');
    let ReferenceModule = path[path.length - 2] + '-' + path[path.length - 1];
    let cred = jQuery('#inputhiddenCredential').val().replaceAll('"', "|");

    let uploadIfame = `<iframe src="/iComponents/File_Upload?parmams=ReferenceID:|${iUID}|,ReferenceModule:|${ReferenceModule}|,SourceQID1:|${iQID}|,SourceQID2:null,SourceQID3:null,SourceSID:null,SourceID:null,iAccountQID:|${iAccountQID}|&cred=${cred}&ReferenceDate=${Date}"
                            width="100%" height="750px"
                        ></iframe>`;
    $('#fileUploadContianer').append(uploadIfame);

    jQuery('#labelQID').html(iQID);
    jQuery('#inputiUID').val(iUID);
    jQuery('#inputLetterNo').val(LetterNo);

    jQuery('#inputValue').val(V);
    jQuery('#inputValueText').val(LocalValue);
    jQuery('#inputLocalValue').val(ValueText);
    jQuery('#inputLocalValueText').val(LocalValueText);
    jQuery('#textareaNotes').val(Reasons);
    jQuery('#inputRequestDate').val(RequestDate);
    jQuery('#inputDate').val(Date);
    jQuery('#inputEndDate').val(EndDate);

    jQuery('#selectCurrencyB').val(CurrencyQID).trigger('change');
    jQuery('#SelectCycle').val(CycleQID).trigger('change');

    jQuery('#selectAccountant').val(AccountantQID).trigger('change');
    jQuery('#selectBank').val(BankQID).trigger('change');
    jQuery('#selectGranteeBank').val(GranteeQID).trigger('change');
    jQuery('#selectContact').val(ContactQID).trigger('change');
    jQuery('#inputContactName').val(GranteeName);
}
function LG_update() {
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

    let iQID = $('#labelQID').text();
    argument.push(iQID);////iQID
    argument.push(iQID);////iQIDOld

    let ID = $('#inputiUID').val();//IUID
    if (ID == null || ID == "undefined" || ID == "")
        argument.push('');
    else
        argument.push(ID);//IUID


    let LetterNo = $('#inputLetterNo').val();//LetterNo
    if (LetterNo == null || LetterNo == "undefined" || LetterNo == "")
        argument.push('');
    else
        argument.push(LetterNo);//LetterNo

    let AccountantQID = $('#inputhiddenAccountantQID').val();
    argument.push(AccountantQID);

    //argument.push('');//AccountantQID

    argument.push('');//BankQID
    argument.push('');//GranteeQID
    argument.push('');//GranteeName

    let inputContact = $('#selectContact  option:selected').val()//inputCurrencyQID
    if (inputContact == null || inputContact == "undefined" || inputContact == 'Select')
        argument.push('');
    else
        argument.push(inputContact);//ContactQID


    let areaNotes = $('#textareaNotes').val();//Reasons
    if (areaNotes == null || areaNotes == "undefined" || areaNotes == "")
        argument.push('');
    else
        argument.push(areaNotes);//Reasons

    argument.push('');//ReferenceQID

    let inputCurrencyQID = $('#selectCurrencyB  option:selected').val()//inputCurrencyQID
    if (inputCurrencyQID == null || inputCurrencyQID == "undefined" || inputCurrencyQID == 'Select')
        argument.push('');
    else
        argument.push(inputCurrencyQID);


    argument.push('');//Exchange
    argument.push('1');//ExchangeValue

    let Value = $('#inputValue').val();//Value
    if (Value == null || Value == "undefined" || Value == "")
        argument.push('');
    else
        argument.push(Value);//Value


        argument.push('1');//LocalVal


    let ValueText = $('#inputValueText').val();//inputValueText
    if (ValueText == null || ValueText == "undefined" || ValueText == "")
        argument.push('');
    else
        argument.push(ValueText);//inputValueText

    let LocalValueText = $('#inputLocalValueText').val();//LocalValueText
    if (LocalValueText == null || LocalValueText == "undefined" || LocalValueText == "")
        argument.push('');
    else
        argument.push(ValueText);//LocalValueText


    let RequestDate = jQuery('#inputRequestDate').val(); //RequestDate
    argument.push(RequestDate);

    let Date = jQuery('#inputDate').val(); //Date
    argument.push(Date);

    let EndDate = jQuery('#inputEndDate').val(); //EndDate
    argument.push(EndDate);


    let CycleQID = $('#SelectCycle  option:selected').val()//CycleQID
    if (CycleQID == null || CycleQID == "undefined" || CycleQID == 'Select')
        argument.push('');
    else
        argument.push(CycleQID);//CycleQID

    argument.push('1');//StatusID
    argument.push('');//Notes
    argument.push('');//ImageURL
    argument.push('D');//Impact
    argument.push(false);//IsFinished

    argument.push(''); ////iAccountQID
    let iModify = $('#labeliModify').text();
    argument.push(iModify);////iModify

    let iModifyTime = $('#labeliModifyTime').text();
    argument.push(iModifyTime);////iModifyTime

    let iModifySystem = $('#labeliModifySystem').text();
    argument.push(iModifySystem);////iModifySystem

    let iModifyDevice = $('#labeliModifyDevice').text();
    argument.push(iModifyDevice);////iModifyDevice

    argument.push('');//USER

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Gld/LG/Letters_Of_Guarantee.asmx/iGld_Letters_Of_Guarantee_Upd";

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

                ShowUbdateingrid(response.d);

            },
            error: function (response, status, err) {
                AlertDissmissalText(err.responseJSON.Message, "Danger", "#divLettersOfGuarantee", "before");
            }
        });
}
function ShowUbdateingrid(result) {
    //document.write(result);
    var rows = jQuery.parseJSON(result);


    var msg = rows.iMessage;
    var cls = rows.iClass;
    //var Policy = jQuery('#divPoliciesPanel').html();
    //jQuery('#divPolicies').html('');


    jQuery('#tbodyLG').html('');

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divLettersOfGuarantee", "before");
        return;
    }

    var htmlrow = '';

    for (i = 0; i < rows.iData.length; ++i) {

        var row = rows.iData[i];
        var iQID = row["iQID"];
        var iUID = row["iUID"];
        var LetterNo = row["LetterNo"];
        var BankQID = row["BankQID"];
        var Reasons = row["Reasons"];
        var GranteeName = row["GranteeName"];

        htmlrow += '<tr>';
        htmlrow += '<td>' + (i + 1) + '</td>';
        htmlrow += '<td>' + iUID + '</td>';
        htmlrow += '<td>' + LetterNo + '</td>';
        htmlrow += '<td>' + BankQID + '</td>';
        htmlrow += '<td>' + Reasons + '</td>';
        htmlrow += '<td>' + GranteeName + '</td>';
        htmlrow += '<td>' + ('<button type="button" data-toggle="modal" name="' + iQID + '" onclick="LG_View(' + "'getLGData'" + ', this.name); CycleStatus_Qry();" class="btn btn-info waves-effect waves-light btn-sm btn-circle m-2" style="width:40%;border-radius:5px"><i class="ti-pencil-alt"></i></button>' +
            '<button type="button" name="' + iQID + '" onclick="LG_View(' + "'DeleteLG'" + ', this.name);" class="btn btn-danger btn-sm waves-effect waves-light btn-circle m-2" style="width:40%;border-radius:5px"><i class="ti-trash"></i></button>') +
            '</td>';
        htmlrow += '</tr>';



    }

    jQuery('#tbodyLG').html(htmlrow);



}

//delete
function DeleteLG(result) {
    var rows = JSON.parse(result);

    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    var Entrycred;

    Entrycred = jQuery('#inputhiddenCredential').val();

    let stringRow = JSON.stringify(rows.iData[0]);
    let row = JSON.parse(stringRow);

    Entrycred = JSON.parse(Entrycred);
    var arr = [];
    arr.push(Entrycred.h);
    arr.push(Entrycred.m);
    arr.push(Entrycred.u);


    //alert('ChartQID = ' + argu[0] + ', iQID = ' + argu[1]);

    var iQID = row["iQID"];
    var argument = [];
    argument.push(iQID);//iQID
    argument.push('');//iDeleteRelatedData
    argument.push('');//iReference


    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Gld/LG/Letters_Of_Guarantee.asmx/iGld_Letters_Of_Guarantee_Del";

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
                $('#trLG_' + iQID).remove();
            },
            error: function (response, status, err) {
                AlertDissmissalText(err.responseJSON.Message, "Danger", "#divLettersOfGuarantee", "before");
            }
        });

}

//LGStatus insert
function statusInsert() {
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
    var labelQID = $('#labelQID').text();
    if (labelQID == null || labelQID == "undefined" || labelQID == "")
    argument.push('');
    else
        argument.push(labelQID);//LetterQID

    argument.push('');//ref SID


    let Date = jQuery('#StatusDate').val(); //StatusDate
    argument.push(Date);//StatusDate

    argument.push('');//iUID


    let CycleQIDSt = $('#SelectCycle  option:selected').val()//CycleQID
    if (CycleQIDSt == null || CycleQIDSt == "undefined" || CycleQIDSt == 'Select')
        argument.push('');
    else
        argument.push(CycleQIDSt);//CycleQIDSt

    let CycleQID = $('#SelectCycleStatus  option:selected').val()//StatusID
    if (CycleQID == null || CycleQID == "undefined" || CycleQID == 'Select')
        argument.push('');
    else
        argument.push(CycleQID);//StatusID

    
    
    argument.push('');//AccountantQID
    argument.push('');//
    argument.push('');//
    argument.push('0');//

    let statusValue = $('#statusValue').val();//statusValue
    if (statusValue == null || statusValue == "undefined" || statusValue == "")
        argument.push('');
    else
        argument.push(statusValue);//Value
    
    argument.push('0');//LocalValue
    argument.push('');//ValueText
    argument.push('');//LocalValueText

    var statusNote = $('#statusNote').val();
    if (statusNote == null || statusNote == "undefined" || statusNote == "")
        argument.push('');
    else
        argument.push(statusNote);//statusNote

    argument.push('D');//Impact
    argument.push(false);//IsFinished
    argument.push('');//iEntry
    argument.push('');//iEntryTime
    argument.push('');//
    argument.push('');//

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Gld/LG/Letters_Of_Guarantee_Status.asmx/iGld_Letters_Of_Guarantee_Status_Ins";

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
                LGStatus_refresh(response.d);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err.responseJSON.Message, "Danger", "#divLettersOfGuarantee", "before");
            }
        });
}

//LGStatus Qry
function LGStatus(result) {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    var rows = jQuery.parseJSON(result);
    var row = rows.iData[0];
    var iQID = row.iQID;
    var StatusDate = row.Date;
    var Entrycred;

    Entrycred = jQuery('#inputhiddenCredential').val();

    Entrycred = JSON.parse(Entrycred);
    var arr = [];
    arr.push(Entrycred.h);
    arr.push(Entrycred.m);
    arr.push(Entrycred.u);

    var argument = [];

    argument.push(iQID);//LetterQID
    argument.push('');//ref SID
    argument.push('');//StatusDate
    argument.push('');//iUID
    argument.push('');//CycleQID
    argument.push('');//StatusID
    argument.push('');//AccountantQID
    argument.push('');//CurrencyQID
    argument.push('');//Exchange
    argument.push('');//ExchangeValue
    argument.push('');//Value
    argument.push('');//LocalValue
    argument.push('');//ValueText
    argument.push('ORDER BY [StatusDate] DESC, [SID] DESC');//ORDER
   

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Gld/LG/Letters_Of_Guarantee_Status.asmx/iGld_Letters_Of_Guarantee_Status_Qry";
    ShowProgressSmall("#divtableAccounts");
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
                ShowLG_status(response.d);
                jQuery('#divShowProgress').remove();
                var message = JSON.parse(response.d);
                AlertDissmissalText(message.iMessage, "Success", "#divLettersOfGuarantee", "before");
            },
            error: function (response, status, err) {
                AlertDissmissalText(err.responseJSON.Message, "Danger", "#divLettersOfGuarantee", "before");
                jQuery('#divShowProgress').remove();
            }
        });

}
function LGStatus_refresh(result) {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    var rows = jQuery.parseJSON(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divLettersOfGuarantee", "before");
        return;
    }
    AlertDissmissalText(msg, cls, "#lg-list-grid", "before");
    if (rows.iData.length > 0) {
        var row = rows.iData[0];
        var LetterQID = row.LetterQID;
        var Entrycred;

        Entrycred = jQuery('#inputhiddenCredential').val();

        Entrycred = JSON.parse(Entrycred);
        var arr = [];
        arr.push(Entrycred.h);
        arr.push(Entrycred.m);
        arr.push(Entrycred.u);

        var argument = [];

        argument.push(LetterQID);//LetterQID
        argument.push('');//ref SID
        argument.push('');//StatusDate
        argument.push('');//iUID
        argument.push('');//CycleQID
        argument.push('');//StatusID
        argument.push('');//AccountantQID
        argument.push('');//CurrencyQID
        argument.push('');//Exchange
        argument.push('');//ExchangeValue
        argument.push('');//Value
        argument.push('');//LocalValue
        argument.push('');//ValueText
        argument.push('ORDER BY [StatusDate] DESC, [SID] DESC');//order


        var data = { Credential: arr, Data: argument };
        var datastr = JSON.stringify(data);
        var srv = "/iServices/Core/Gld/LG/Letters_Of_Guarantee_Status.asmx/iGld_Letters_Of_Guarantee_Status_Qry";
        ShowProgressSmall("#divtableAccounts");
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
                    ShowLG_status(response.d);
                    jQuery('#divShowProgress').remove();
                },
                error: function (response, status, err) {
                    AlertDissmissalText(err.responseJSON.Message, "Danger", "#divLettersOfGuarantee", "before");
                    jQuery('#divShowProgress').remove();
                }
            });
    }
    
}
function ShowLG_status(result) {
    var rows = jQuery.parseJSON(result);


    var msg = rows.iMessage;
    var cls = rows.iClass;
    //var Policy = jQuery('#divPoliciesPanel').html();
    //jQuery('#divPolicies').html('');


    jQuery('#LG_StatusBody').html('');

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divLettersOfGuarantee", "before");
        return;
    }

    var htmlrow = '';

    for (i = 0; i < rows.iData.length; ++i) {

        var row = rows.iData[i];
        
        var row = rows.iData[i];
        var iUID = row["iUID"];
        var SID = row["SID"]
        var LetterQID = row["LetterQID"];
        var StatusDate = row["StatusDate"];
        var StatusName = row["StatusID_Name"];
        var Value = row["Value"];
        var Notes = row["Notes"];
        var IsFinished = row["IsFinished"];

        if (IsFinished == 'False') {
            htmlrow += '<tr style="color:MediumSeaGreen" id="trLG_Status' + LetterQID + '">';
            htmlrow += '<td>' + (i + 1) + '</td>';
            htmlrow += '<td>' + SID + '</td>';
            htmlrow += '<td>' + StatusName + '</td>';
            htmlrow += '<td>' + StatusDate + '</td>';
            htmlrow += '<td>' + Value + '</td>';
            htmlrow += '<td>' + Notes + '</td>';
            htmlrow += '<td>' + ('<button type="button" data-toggle="modal"  onclick="LG_S_View(' + "'confirmLG_status'" + ', \'' + LetterQID + '\', \'' + SID + '\');" class="btn btn-info waves-effect waves-light btn-sm btn-circle m-2" style="width:40%;border-radius:5px">Confirm</button>' +
                '<button type="button" onclick = "LG_S_View(' + "'DeleteLG_status'" + ',\'' + LetterQID + '\', \'' + SID + '\');" class="btn btn-danger btn-sm waves-effect waves-light btn-circle m-2" style="width:40%;border-radius:5px"><i class="ti-trash"></i></button>') +
                '</td>';
            htmlrow += '</tr>';
        }
        else {
            htmlrow += '<tr style="color:MediumSeaGreen" id="trLG_Status' + LetterQID + '">';
            htmlrow += '<td>' + (i + 1) + '</td>';
            htmlrow += '<td>' + SID + '</td>';
            htmlrow += '<td>' + StatusName + '</td>';
            htmlrow += '<td>' + StatusDate + '</td>';
            htmlrow += '<td>' + Value + '</td>';
            htmlrow += '<td>' + Notes + '</td>';
            htmlrow += '<td>Finished</td>';
            htmlrow += '</tr>';
        }
      

    }
    jQuery('#LG_StatusBody').html(htmlrow);
}

//LGStatus check
function LG_S_View(event, LetterQID, SID) {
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

    argument.push(LetterQID);//LetterQID
    argument.push(SID);//ref SID
    argument.push('');//StatusDate
    argument.push('');//iUID
    argument.push('');//CycleQID
    argument.push('');//StatusID
    argument.push('');//AccountantQID
    argument.push('');//CurrencyQID
    argument.push('');//Exchange
    argument.push('');//ExchangeValue
    argument.push('');//Value
    argument.push('');//LocalValue
    argument.push('');//ValueText
    argument.push('');//LocalValueText


    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Gld/LG/Letters_Of_Guarantee_Status.asmx/iGld_Letters_Of_Guarantee_Status_Qry";
    ShowProgressSmall("#divtableAccounts");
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

                if (event === "DeleteLG_status") {
                    LG_Status_Delete(response.d);
                    LGStatus_refresh(response.d);

                }
                else {
                    LGStatus_finish(response.d);
                }
               
            },
            error: function (response, status, err) {
                AlertDissmissalText(err.responseJSON.Message, "Danger", "#divLettersOfGuarantee", "before");
                jQuery('#divShowProgress').remove();
            }
        });

}
//LGStatus Delete
function LG_Status_Delete(result) {
    var rows = JSON.parse(result);

    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    var Entrycred;

    Entrycred = jQuery('#inputhiddenCredential').val();

    let stringRow = JSON.stringify(rows.iData[0]);
    let row = JSON.parse(stringRow);

    Entrycred = JSON.parse(Entrycred);
    var arr = [];
    arr.push(Entrycred.h);
    arr.push(Entrycred.m);
    arr.push(Entrycred.u);



    //alert('ChartQID = ' + argu[0] + ', iQID = ' + argu[1]);

    var LetterQID = row["LetterQID"];
    var SID = row["SID"];
    var argument = [];
    argument.push(LetterQID);//LetterQID
    argument.push(SID);//SID
    argument.push('');//iDeleteRelatedData
    argument.push('');//iReference

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Gld/LG/Letters_Of_Guarantee_Status.asmx/iGld_Letters_Of_Guarantee_Status_del";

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
                $('#trLG_Status' + LetterQID).remove();
                
            },
            error: function (response, status, err) {
                AlertDissmissalText(err.responseJSON.Message, "Danger", "#divLettersOfGuarantee", "before");
            }
        });
}

//finish LGStatus
function LGStatus_finish(result)
{
    var rows = JSON.parse(result);

    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    var Entrycred;

    Entrycred = jQuery('#inputhiddenCredential').val();

    let stringRow = JSON.stringify(rows.iData[0]);
    let row = JSON.parse(stringRow);

    Entrycred = JSON.parse(Entrycred);
    var arr = [];
    arr.push(Entrycred.h);
    arr.push(Entrycred.m);
    arr.push(Entrycred.u);


    //alert('ChartQID = ' + argu[0] + ', iQID = ' + argu[1]);

    var LetterQID = row["LetterQID"];
    var SID = row["SID"];
    var argument = [];

    argument.push(LetterQID);
    argument.push(SID);
    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Gld/LG/Letters_Of_Guarantee_Status.asmx/iGld_Letters_Of_Guarantee_Status_Finish";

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
                LGStatus_refresh(response.d);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err.responseJSON.Message, "Danger", "#divLettersOfGuarantee", "before");
            }
        });
}
//clear
function ClearAllfeilds() {
    $('#fileUploadContianer').html('');
    $("#filesTab").addClass(["disabled"]);
    jQuery('#SelectCycle').val(null).trigger('change');
    jQuery('#inputValue').val('');
    jQuery('#inputiUID').val('');
    jQuery('#inputLetterNo').val(''); 
    jQuery('#inputRequestDate').val('');
    jQuery('#inputDate').val('');
    jQuery('#inputEndDate').val('');
    jQuery('#textareaNotes').val('');
    jQuery('#inputContactName').val('');
    jQuery('#SelectGrantee').val(null).trigger('change');
    jQuery('#selectGranteeBank').val(null).trigger('change');
    jQuery('#selectContact').val(null).trigger('change');
    jQuery('#selectBank').val(null).trigger('change');
}
function ClearApplyStatusFeilds() {
    jQuery('#statusNote').val('');
    jQuery('#SelectCycleStatus').val(null).trigger('change');
    jQuery('#StatusDate').val('');
    jQuery('#statusValue').val('');
}
//init
function InitLettersOfGuarantee() {

    var url = "/iServices/Utilities/Encryption.asmx/GetCredential";
    ShowProgressSmall("#divLettersOfGuarantee");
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
                
                LG_Qry();
                jQuery('#divShowProgress').remove();
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#loginform", "before");
                jQuery('#divShowProgress').remove();
            }
        });
}