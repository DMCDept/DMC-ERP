jQuery(window).ready(
    function () {
        InitDetails();
    }
);

//ContactQID
function selectContactCommands() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    jQuery('#loadContact').removeClass('d-none');
    var cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);

    var argument = [];
    argument.push('');//iQID
    argument.push('');//BirthZoneQID
    argument.push('');//MaritalQID
    argument.push('');//ReligionQID
    argument.push('');//NationalityQID
    argument.push('');//MilitaryQID
    argument.push('');//BusinessQID
    argument.push('');//BloodGroupQID
    argument.push('');//JobQID
    argument.push('');//SecondNationalityQID
    argument.push('');//ZoneQID
    argument.push('');//ClassQID
    argument.push('');//CategoryQID
    argument.push('');//DivisionQID
    argument.push('');//SectorQID
    argument.push('');//SectionQID
    argument.push('');//GroupQID
    argument.push('');//TemplateQID
    argument.push('');//RepQID
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('Order By Name ASC');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Cnt/Contacts.asmx/iCnt_Contacts_Sp_Qry";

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
                initContactCommands(response.d);
                ShowLanguage(response.d);
                jQuery('#loadContact').addClass('d-none');
                jQuery('#SelectContactLabl').removeClass('d-none');
                checkPreLoadContact();
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#SelectContact", "after");
            }
        });


}

function initContactCommands(result) {

    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;


    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#SelectContact", "after");
        return;
    }


    let contactoption = '<optgroup id="optgroupcontactoptions" label="Contact List">\n';

    if (rows.iData.length === 0) {
        contactoption += '<option value=""> No Data To Provide</option>\n';
    }

    for (z = 0; z < rows.iData.length; ++z) {
        let row = rows.iData[z];
        let iQID = row["iQID"];
        let Name = row["Name"];
        contactoption += '<option value="' + iQID + '">' + Name + '</option>\n';
    }
    contactoption += '</optgroup>';
    jQuery('#SelectContact').append(contactoption);
}

function checkPreLoadContact() {
    let hashes = window.location.href;
    let argu = hashes.split('/');
    let iQID = argu[5];
    if (iQID !== undefined && iQID !== "undefined" && iQID !== "") {
        jQuery('#SelectContact').val(iQID);
        $("#SelectContact").select2().on('select2:select', function (evt) {
            $(this).attr("title", $(this).val());
        });
        changeContact();
    }
    else {
        jQuery('#SelectContact').val('');
        $("#SelectContact").select2().on('select2:select', function (evt) {
            $(this).attr("title", $(this).val());
        });
    }
}

function changeContact() {
    jQuery('#SelectContactLabl').addClass('d-none');
    $('#DetailsTab li:first-child a').tab('show');
    Contact_Contacts_Qry();
}

function ShowLanguage(result) {
    var rows = jQuery.parseJSON(result);

    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divContact_Details", "before");
        return;
    }

    let inputlang = '';
    //Address
    var AddressLanguageList = jQuery('#ulAddressLanguages').html();
    var AddressLanguageContent = jQuery('#langtabAddressContent').html();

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
        langlink = AddressLanguageList.replace('id="AdressStandardTab">Standard<', '>' + NativeName + '<');
        langlink = langlink.replace('"languageAddressClass"', '"' + Class + '"');
        langlink = langlink.replace('#AddressDataTabStandard', "#" + NodeName.toLowerCase() + 'AdressDataTab');

        var langtab = '';
        langtab = AddressLanguageContent.replace('id="AddressDataTabStandard"', 'id="' + NodeName.toLowerCase() + 'AdressDataTab"');

        lang = lang + langlink;
        jQuery('#ulAddressLanguages').append(lang);

        langContent = langContent + langtab;
        jQuery('#langtabAddressContent').append(langContent);
        inputlang += NodeName;
    }
    $('#inputhiddenLangs').val(inputlang);

    $('#divAddressLanguageTabs li:first-child a').tab('show');

    //Certificate
    var CertificateLanguageList = jQuery('#ulCertificateLanguages').html();
    var CertificateLanguageContent = jQuery('#langtabCertificateContent').html();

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

        var langlink = '';
        langlink = CertificateLanguageList.replace('id="CertificateStandardTab">Standard<', '>' + NativeName + '<');
        langlink = langlink.replace('"CertificatelanguageClass"', '"' + Class + '"');
        langlink = langlink.replace('#CertificateDataTabStandard', "#" + NodeName.toLowerCase() + 'CertificateDataTab');

        var langtab = '';
        langtab = CertificateLanguageContent.replace('id="CertificateDataTabStandard"', 'id="' + NodeName.toLowerCase() + 'CertificateDataTab"');

        lang = lang + langlink;
        jQuery('#ulCertificateLanguages').append(lang);

        langContent = langContent + langtab;
        jQuery('#langtabCertificateContent').append(langContent);
    }

    $('#divCertificateLanguageTabs li:first-child a').tab('show');
    //Contact
    var ContactLanguageList = jQuery('#ulContactLanguages').html();
    var ContactLanguageContent = jQuery('#langtabContactContent').html();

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

        var langlink = '';
        langlink = ContactLanguageList.replace('id="ContactStandardTab">Standard<', '>' + NativeName + '<');
        langlink = langlink.replace('"languageContactClass"', '"' + Class + '"');
        langlink = langlink.replace('#ContactDataTabStandard', "#" + NodeName.toLowerCase() + 'ContactDataTab');

        var langtab = '';
        langtab = ContactLanguageContent.replace('id="ContactDataTabStandard"', 'id="' + NodeName.toLowerCase() + 'ContactDataTab"');

        lang = lang + langlink;
        jQuery('#ulContactLanguages').append(lang);

        langContent = langContent + langtab;
        jQuery('#langtabContactContent').append(langContent);
    }

    $('#divContactLanguageTabs li:first-child a').tab('show');
    //Courses
    var CoursesLanguageList = jQuery('#ulCourseLanguages').html();
    var CoursesLanguageContent = jQuery('#langtabCourseContent').html();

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

        var langlink = '';
        langlink = CoursesLanguageList.replace('id="ContactStandardTab">Standard<', '>' + NativeName + '<');
        langlink = langlink.replace('"CourselanguageClass"', '"' + Class + '"');
        langlink = langlink.replace('#CourseDataTabStandard', "#" + NodeName.toLowerCase() + 'CourseDataTab');

        var langtab = '';
        langtab = CoursesLanguageContent.replace('id="CourseDataTabStandard"', 'id="' + NodeName.toLowerCase() + 'CourseDataTab"');

        lang = lang + langlink;
        jQuery('#ulCourseLanguages').append(lang);

        langContent = langContent + langtab;
        jQuery('#langtabCourseContent').append(langContent);
    }
    $('#divCourseLanguageTabs li:first-child a').tab('show');

    //Persons
    var PersonsLanguageList = jQuery('#ulPersonLanguages').html();
    var PersonsLanguageContent = jQuery('#langtabPersonContent').html();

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

        var langlink = '';
        langlink = PersonsLanguageList.replace('id="PersonStandardTab">Standard<', '>' + NativeName + '<');
        langlink = langlink.replace('"languagePersonClass"', '"' + Class + '"');
        langlink = langlink.replace('#PersonDataTabStandard', "#" + NodeName.toLowerCase() + 'PersonsDataTab');

        var langtab = '';
        langtab = PersonsLanguageContent.replace('id="PersonDataTabStandard"', 'id="' + NodeName.toLowerCase() + 'PersonsDataTab"');

        lang = lang + langlink;
        jQuery('#ulPersonLanguages').append(lang);

        langContent = langContent + langtab;
        jQuery('#langtabPersonContent').append(langContent);
    }
    $('#divPersonLanguageTabs li:first-child a').tab('show');

    //Relatives
    var RelativeLanguageList = jQuery('#ulRelativeLanguages').html();
    var RelativeLanguageContent = jQuery('#langRelativetabContent').html();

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

        var langlink = '';
        langlink = RelativeLanguageList.replace('id="RelativeStandardTab">Standard<', '>' + NativeName + '<');
        langlink = langlink.replace('"RelativelanguageClass"', '"' + Class + '"');
        langlink = langlink.replace('#RelativeDataTabStandard', "#" + NodeName.toLowerCase() + 'RelativesDataTab');

        var langtab = '';
        langtab = RelativeLanguageContent.replace('id="RelativeDataTabStandard"', 'id="' + NodeName.toLowerCase() + 'RelativesDataTab"');

        lang = lang + langlink;
        jQuery('#ulRelativeLanguages').append(lang);

        langContent = langContent + langtab;
        jQuery('#langRelativetabContent').append(langContent);
    }
    $('#divRelativeLanguageTabs li:first-child a').tab('show');

    //Reps
    var RepsLanguageList = jQuery('#ulRepLanguages').html();
    var RepsLanguageContent = jQuery('#langReptabContent').html();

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

        var langlink = '';
        langlink = RepsLanguageList.replace('id="RepstandardTab">Standard<', '>' + NativeName + '<');
        langlink = langlink.replace('"languageRepClass"', '"' + Class + '"');
        langlink = langlink.replace('#DataRepTabStandard', "#" + NodeName.toLowerCase() + 'RepDataTab');

        var langtab = '';
        langtab = RepsLanguageContent.replace('id="DataRepTabStandard"', 'id="' + NodeName.toLowerCase() + 'RepDataTab"');

        lang = lang + langlink;
        jQuery('#ulRepLanguages').append(lang);

        langContent = langContent + langtab;
        jQuery('#langReptabContent').append(langContent);
    }
    $('#divRepLanguageTabs li:first-child a').tab('show');

    //Skills
    var SkillsLanguageList = jQuery('#ulSkillLanguages').html();
    var SkillsLanguageContent = jQuery('#langtabSkillContent').html();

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

        var langlink = '';
        langlink = SkillsLanguageList.replace('id="SkillstandardTab">Standard<', '>' + NativeName + '<');
        langlink = langlink.replace('"languageSkillClass"', '"' + Class + '"');
        langlink = langlink.replace('#DataTabSkillStandard', "#" + NodeName.toLowerCase() + 'SkillDataTab');

        var langtab = '';
        langtab = SkillsLanguageContent.replace('id="DataTabSkillStandard"', 'id="' + NodeName.toLowerCase() + 'SkillDataTab"');

        lang = lang + langlink;
        jQuery('#ulSkillLanguages').append(lang);

        langContent = langContent + langtab;
        jQuery('#langtabSkillContent').append(langContent);
    }
    $('#divSkillLanguageTabs li:first-child a').tab('show');

    //SocialLinks
    var SocialLinksLanguageList = jQuery('#ulSocial_LinkLanguages').html();
    var SocialLinksLanguageContent = jQuery('#langtabSocial_LinkContent').html();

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

        var langlink = '';
        langlink = SocialLinksLanguageList.replace('id="Social_LinkstandardTab">Standard<', '>' + NativeName + '<');
        langlink = langlink.replace('"languageSocial_LinkClass"', '"' + Class + '"');
        langlink = langlink.replace('#Social_LinkDataTabStandard', "#" + NodeName.toLowerCase() + 'SocialLinksDataTab');

        var langtab = '';
        langtab = SocialLinksLanguageContent.replace('id="Social_LinkDataTabStandard"', 'id="' + NodeName.toLowerCase() + 'SocialLinksDataTab"');

        lang = lang + langlink;
        jQuery('#ulSocial_LinkLanguages').append(lang);

        langContent = langContent + langtab;
        jQuery('#langtabSocial_LinkContent').append(langContent);
    }
    $('#divSkillLanguageTabs li:first-child a').tab('show');
}

function InitDetails() {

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
                selectContactCommands();
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#loginform", "after");
                jQuery('#divShowProgress').remove();
            }
        });

}
