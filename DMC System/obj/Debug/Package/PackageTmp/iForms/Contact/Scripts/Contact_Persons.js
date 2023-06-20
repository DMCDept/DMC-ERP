//Save
function Contact_Persons_Save() {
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

    let ContactQID = jQuery('#SelectContact').val();
    let SID = $('#inputhiddenContact_Person').val();
    let event = '';

    if (SID === '') {
        argument.push(ContactQID);//ContactQID   0
        argument.push('');//SID   1
        event = 'Insert';
    }
    else {
        argument.push(ContactQID);//ContactQID  0
        argument.push(ContactQID);//ContactQIDOld 1
        argument.push(SID);//SID  2
        argument.push(SID);//SIDOld 3
        event = 'Update';
    }

    var standardDiv = jQuery('#PersonDataTabStandard');

    let Title = standardDiv.find('#inputPersonTitle').val();
    argument.push(Title);//Title    4

    var Name = standardDiv.find('#inputPersonName').val();
    argument.push(Name);//Name     5

    let PersonQID = jQuery('#SelectPerson').val();
    argument.push(PersonQID); //PersonQID 6

    let Mobile = jQuery('#inputPersonMobile').val();
    argument.push(Mobile);//Mobile    7

    let Tel = jQuery('#inputPersonTel').val();
    argument.push(Tel);//Tel    8

    let Fax = jQuery('#inputPersonFax').val();
    argument.push(Fax);//Fax    9

    let Priority = jQuery('#inputPersonPriority').val();
    argument.push(Priority);//Priority    10

    var Notes = standardDiv.find('#textareaPersonNotes').val();
    argument.push(Notes);//Notes     11
          
    argument.push('');//iModify     12

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);

    var srv = "";

    if (SID === '') {
        srv = "/iServices/Core/Cnt/Contact_Persons.asmx/iCnt_Contact_Persons_Sp_Ins";
    }
    else {
        srv = "/iServices/Core/Cnt/Contact_Persons.asmx/iCnt_Contact_Persons_Sp_Upd";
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
                saveTableLocalizations(response.d);
                if (SID === '') ShowNewContact_Person(response.d);
                else UpdateContact_PersonRow(response.d);
                clearPersonForm();
                var message = JSON.parse(response.d);
                AlertDissmissalText(message.iMessage, message.iClass, "#divContact_Details", "before");
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divContact_Details", "before");
            }
        });
}

function ShowNewContact_Person(result) {

    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divContact_Details", "before");
        return;
    }


    var rownumber = '*';

    var newrowdetails = '';

    formLbl = "$('#FormLbl').text('Update');";

    for (c = 0; c < rows.iData.length; ++c) {

        var row = rows.iData[c];
        var ContactQID = row["ContactQID"];
        var SID = row["SID"];
        var PersonQID = row["PersonQID"];
        var Name = row["Name"];
        var Mobile = row["Mobile"];
        var PersonQID_Name = row["PersonQID_Name"];

        newrowdetails += '<tr class="align-content-center bg-info text-white"  id="' + ContactQID + '-' + SID + '-Persontr">';
        newrowdetails += '<td class="text-nowrap text-center align-middle" scope="row">' + rownumber + '</td>';

        
        newrowdetails += '<td class="align-middle" id ="' + ContactQID + '-' + SID + '-PersonQID_NameField">' + PersonQID_Name + '</td>';
        newrowdetails += '<td class="align-middle" id ="' + ContactQID + '-' + SID + '-PersonNameField">' + Name + '</td>';
        newrowdetails += '<td class="align-middle" id ="' + ContactQID + '-' + SID + '-MobileField">' + Mobile + '</td>';
               
        newrowdetails += '<td>';
        //table row Controls
        newrowdetails += '<a class="btn btn-info waves-effect waves-light btn-sm btn-circle m-2" name="' + ContactQID + ',' + SID + '" onclick="Contact_Persons_View(' + "'ViewCick'" + ', this.name);' + formLbl + '" data-toggle="modal" data-target=".bs-addPersons-modal-lg"><i class="ti-pencil-alt"></i></a>';
        newrowdetails += '<button class="btn btn-danger btn-sm waves-effect waves-light btn-circle m-2" data-toggle="modal" name="' + ContactQID + ',' + SID + '" onclick="Contact_Persons_View(' + "'DeleteCick'" + ', this.name);" data-target="#delPersonsModal" data-whatever="@mdo" type="button"><i class="ti-trash"></i></button>';
        //end table row
        newrowdetails += '</td>';
        newrowdetails += '</tr>';

    }

    $('#tbodyContact_Person').prepend(newrowdetails);

}

function UpdateContact_PersonRow(result) {

    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divContact_Details", "before");
        return;
    }

    var row = rows.iData[0];
    var ContactQID = row["ContactQID"];
    var SID = row["SID"];
    var PersonQID = row["PersonQID"];
    var Name = row["Name"];
    var Mobile = row["Mobile"];
    var PersonQID_Name = row["PersonQID_Name"];

    var UpdRow = jQuery('#' + ContactQID + '-' + SID + '-Persontr');
   
    UpdRow.find('#' + ContactQID + '-' + SID + '-PersonQID_NameField').text(PersonQID_Name);
    UpdRow.find('#' + ContactQID + '-' + SID + '-PersonNameField').text(Name);
    UpdRow.find('#' + ContactQID + '-' + SID + '-MobileField').text(Mobile);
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

    var ContactQID = jQuery('#SelectContact').val();
    var SID = $('#inputhiddenContact_Person').val();

    var keysArgu = [ContactQID, SID];

    let Key1St = keysArgu[0];
    let Key4Th = keysArgu[1];

    var langArgu = [];

    let ObjectName = '[iCnt].[Contact_Persons]';
    langArgu.push(ObjectName);//SID

    let Keys = '';
    Keys = 'ContactQID=' + Key1St + '|' + '' + '|' + '' +  '|' +Key4Th;
    langArgu.push(Keys);//

   
    var LangD = jQuery('#inputhiddenLangs').val();
    var LangRows = LangD.split(',');

    for (il = 0; il < LangRows.length; ++il) {

        var NodeName = LangRows[il];

        var langDiv = jQuery('#' + NodeName.toLowerCase() + 'DataTab');

        var LangTitle = langDiv.find('#inputPersonTitle').val();
        var LangName = langDiv.find('#inputPersonName').val();
        var LangNotes = langDiv.find('#textareaPersonNotes').val();


        let Langs = 'Langs:' + NodeName;
        langArgu.push(Langs);//

        if (LangTitle !== '') {
            Field = 'Title|' + LangTitle;
            langArgu.push(Field);
        }

        if (LangName !== '') {
            Field = 'Name|' + LangName;
            langArgu.push(Field);
        }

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
               
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divContact_Details", "before");
            }
        });
}

//Delete
function Contact_Persons_Delete() {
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


    let ContactQID = jQuery('#SelectContact').val();
    let SID = $('#inputhiddenContact_Person').val();

    argument.push(ContactQID);//ContactQID 
    argument.push(SID);//SID  
    argument.push(''); //iDeleteRelatedData
    argument.push(''); //iReference


    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);

    var srv = "/iServices/Core/Cnt/Contact_Persons.asmx/iCnt_Contact_Persons_Sp_Del";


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
                jQuery('#' + ContactQID + '-' + SID + '-Persontr').remove();
                $('#inputhiddenContact_Person').val('');
                var message = JSON.parse(response.d);
                AlertDissmissalText(message.iMessage, message.iClass, "#divContact_Details", "before");
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divContact_Details", "before");
            }
        });

}

function DeleteContact_Person(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divContact_Details", "before");
        return;
    }

    let stringRow = JSON.stringify(rows.iData[0]);
    let row = JSON.parse(stringRow);

    let SID = row["SID"];
    $('#inputhiddenContact_Person').val(SID);

}

//Qry
function Contact_Persons_Qry() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    $("#Contact_PersonsLoad").removeClass(["d-none"]);

    var cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);


    var argument = [];
    let ContactQID = jQuery('#SelectContact').val();
    argument.push(ContactQID);//ContactQID 
    argument.push('');//SID 
    argument.push('');//PersonQID 
    let Top = 'Top ' + jQuery('#inputTopPersons').val();
    argument.push(Top);//Top
    argument.push('');//Where
    let Keyword = jQuery('#inputSearchPersons').val();
    argument.push("%" + Keyword + "%");//Keyword
    argument.push('');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Cnt/Contact_Persons.asmx/iCnt_Contact_Persons_Sp_Qry";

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
                ShowContact_PersonResults(response.d);
                ShowContact_Person(response.d);
                $("#Contact_PersonsLoad").addClass(["d-none"]);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divContact_Details", "before");
            }
        });


}

function ShowContact_PersonResults(result) {

    var rows = JSON.parse(result);

    var Records = jQuery('#btnRecordsNoPersons').html();
    jQuery('#btnRecordsNoPersons').html('');
    var Result = jQuery('#btnResultOfRecordsPersons').html();
    jQuery('#btnResultOfRecordsPersons').html('');

    var msg = rows.iMessage;
    var cls = rows.iClass;


    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divContact_Details", "before");
        return;
    }

    var tRecords = rows.RecordsNo;
    var tResult = rows.ResultOfRecords;

    $('#btnRecordsNoPersons').append(tRecords);
    $('#btnResultOfRecordsPersons').append(tResult);

}

function ShowContact_Person(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;
    jQuery('#tbodyContact_Person').html('');

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divContact_Details", "before");
        return;
    }
    formLbl = "$('#FormLbl').text('Update');";

    var rownumber = 1;

    var rowdetails = '';
    for (c = 0; c < rows.iData.length; ++c) {

        var row = rows.iData[c];
        var ContactQID = row["ContactQID"];
        var SID = row["SID"];
        var PersonQID = row["PersonQID"];
        var Name = row["Name"];
        var Mobile = row["Mobile"];
        var PersonQID_Name = row["PersonQID_Name"];

        rowdetails += '<tr class="align-content-center" id="' + ContactQID + '-' + SID + '-Persontr">';
        rowdetails += '<td class="text-nowrap text-center align-middle" scope="row">' + rownumber + '</td>';

        rowdetails += '<td class="align-middle" id ="' + ContactQID + '-' + SID + '-PersonQID_NameField">' + PersonQID_Name + '</td>';
        rowdetails += '<td class="align-middle" id ="' + ContactQID + '-' + SID + '-PersonNameField">' + Name + '</td>';
        rowdetails += '<td class="align-middle" id ="' + ContactQID + '-' + SID + '-MobileField">' + Mobile + '</td>';
        rowdetails += '<td>';

        //table row Controls
        rowdetails += '<a class="btn btn-info waves-effect waves-light btn-sm btn-circle m-2" name="' + ContactQID + ',' + SID + '" onclick="Contact_Persons_View(' + "'ViewCick'" + ', this.name);' + formLbl + '" data-toggle="modal" data-target=".bs-addPersons-modal-lg"><i class="ti-pencil-alt"></i></a>';
        rowdetails += '<button class="btn btn-danger btn-sm waves-effect waves-light btn-circle m-2" data-toggle="modal" name="' + ContactQID + ',' + SID + '" onclick="Contact_Persons_View(' + "'DeleteCick'" + ', this.name);" data-target="#delPersonsModal" data-whatever="@mdo" type="button"><i class="ti-trash"></i></button>';
        //end table row
        rowdetails += '</td>';

        rownumber++;
        rowdetails += '</tr>';
    }
    $('#tbodyContact_Person').append(rowdetails);

}

//View
function Contact_Persons_View(event, Argu) {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    var Argus = Argu.split(',', 2);
    let ContactQID = Argus[0];
    let SID = Argus[1];

    let cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);

    var argument = [];

    argument.push(ContactQID);//ContactQID
    argument.push(SID);//SID
    argument.push('');//PersonQID    
    //let Top = 'Top 1';
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Cnt/Contact_Persons.asmx/iCnt_Contact_Persons_Sp_Qry";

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
                    ViewContact_Person(response.d);
                    ViewPersonSelectCommands(response.d);
                    viewTableLocalizations(response.d);
                }
                if (event === 'DeleteCick')
                    DeleteContact_Person(response.d);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divContact_Details", "before");
            }
        });


}

function ViewContact_Person(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divContact_Details", "before");
        return;
    }

    let stringRow = JSON.stringify(rows.iData[0]);
    let row = JSON.parse(stringRow);

      
    var ContactQID = row["ContactQID"];
    var SID = row["SID"];
    var Title = row["Title"];
    var Name = row["Name"];
    var PersonQID = row["PersonQID"];
    var Mobile = row["Mobile"];
    var Tel = row["Tel"];
    var Fax = row["Fax"];
    var Priority = row["Priority"];
    var Notes = row["Notes"];
    var iAccountQID = row["iAccountQID"];
    var ContactQID_Name = row["ContactQID_Name"];
    var PersonQID_Name = row["PersonQID_Name"];
    var iEntry = row["iEntry"];
    var iEntryTime = row["iEntryTime"];
    var iEntrySystem = row["iEntrySystem"];
    var iEntryDevice = row["iEntryDevice"];
    var iModify = row["iModify"];
    var iModifyTime = row["iModifyTime"];
    var iModifySystem = row["iModifySystem"];
    var iModifyDevice = row["iModifyDevice"];

    $('#inputhiddenContact_Person').val(SID);    

    var standardDiv = jQuery('#PersonDataTabStandard');
    var basicDiv = jQuery('#basicPersonstab');

    //basicPersonstab   
    basicDiv.find('#inputPersonMobile').val(Mobile); 
    basicDiv.find('#inputPersonTel').val(Tel); 
    basicDiv.find('#inputPersonFax').val(Fax); 
    basicDiv.find('#inputPersonPriority').val(Priority); 
    standardDiv.find('#inputPersonTitle').val(Title); 
    standardDiv.find('#inputPersonName').val(Name);
    standardDiv.find('#textareaPersonNotes').val(Notes);
   
    //systemtab
    jQuery('#labelSID').text(SID);
    jQuery('#labelPersonQID').text(PersonQID);
    
    //trackingtab
    jQuery('#labelPersoniAccountQID').text(iAccountQID);
    jQuery('#labelPersoniEntry').text(iEntry);
    jQuery('#labelPersoniEntryTime').text(iEntryTime);
    jQuery('#labelPersoniEntrySystem').text(iEntrySystem);
    jQuery('#labelPersoniEntryDevice').text(iEntryDevice);
    jQuery('#labelPersoniModify').text(iModify);
    jQuery('#labelPersoniModifyTime').text(iModifyTime);
    jQuery('#labelPersoniModifySystem').text(iModifySystem);
    jQuery('#labelPersoniModifyDevice').text(iModifyDevice);

}

function ViewPersonSelectCommands(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divContact_Details", "before");
        return;
    }

    let stringRow = JSON.stringify(rows.iData[0]);
    let row = JSON.parse(stringRow);

    var PersonQID = row["PersonQID"];
    var PersonQID_Name = row["PersonQID_Name"];

    let personsoption = '<optgroup id="optgroupSelectedpersonsoptions" label="Selected Person">\n';
    personsoption += '<option value="' + PersonQID + '">' + PersonQID_Name + '</option>\n';
    personsoption += '</optgroup>';
    jQuery('#SelectPerson').prepend(personsoption);
    jQuery('#SelectPerson').val(PersonQID);
    $("#SelectPerson").change(function () {
        $(this).children("option:selected").val();
    });
      
}

function viewTableLocalizations(result) {

    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;


    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divContact_Details", "before");
        return;
    }

    let ContactQID = jQuery('#SelectContact').val();
    let SID = $('#inputhiddenContact_Person').val();
    let ObjectName = '[iCnt].[Contact_Persons]';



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


        if (ColumnName === 'Title')
            langDiv.find('#inputPersonTitle').val(DataText);

        if (ColumnName === 'Name')
            langDiv.find('#inputPersonName').val(DataText);

        if (ColumnName === 'Notes')
            langDiv.find('#textareaPersonNotes').val(DataText);
    }


}

//Clear
function clearPersonForm() {
    var basicDataDiv = jQuery('#basicPersonstab');
    basicDataDiv.find('#inputPersonMobile').val('');
    basicDataDiv.find('#inputPersonTel').val('');
    basicDataDiv.find('#inputPersonFax').val('');
    basicDataDiv.find('#inputPersonPriority').val(''); 
    
    jQuery('#SelectPerson').val('');
    $("#SelectPerson").select2().on('select2:select', function (evt) {
        $(this).attr("title", $(this).val());
    });
    $("#optgroupSelectedpersonsoptions").remove();
         
    var standardDiv = jQuery('#PersonDataTabStandard');
    standardDiv.find('#inputPersonTitle').val("");
    standardDiv.find('#inputPersonName').val("");
    standardDiv.find('#textareaPersonNotes').val("");

    var LangD = jQuery('#inputhiddenLangs').val();
    var LangRows = LangD.split(',');

    for (il = 0; il < LangRows.length; ++il) {

        var NodeName = LangRows[il];

        var langDiv = jQuery('#' + NodeName + 'DataTab');
        langDiv.find('#inputPersonTitle').val('');
        langDiv.find('#inputPersonName').val('');
        langDiv.find('#textareaPersonNotes').val('');
    }
     $('#inputhiddenContact_Person').val('');
}
