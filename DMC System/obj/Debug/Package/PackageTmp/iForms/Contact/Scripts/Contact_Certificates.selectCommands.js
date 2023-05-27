//CertificateQID 
function selectCertificateCommands(argu) {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    if (argu !== "Load") { return; }
    jQuery('#loadCertificate').removeClass('d-none');
    jQuery('#LoadSelectCertificate').remove();

    var cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);


    var argument = [];
    argument.push('');//iQID   
    argument.push('');//UniversityQID
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('Order By Name ASC');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Cnt/Certificates.asmx/iCnt_Certificates_Sp_Qry";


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
                initCertificateCommands(response.d);
                jQuery('#loadCertificate').addClass('d-none');
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#SelectCertificate", "after");
            }
        });


}

function initCertificateCommands(result) {

    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#SelectCertificate", "after");
        return;
    }
    
    let certificatesoption = '<optgroup id="optgroupcertificatesoptions" label="Certificate List">\n';

    if (rows.iData.length === 0) {
        certificatesoption += '<option value=""> No Data To Provide</option>\n';
    }

    for (z = 0; z < rows.iData.length; ++z) {
        let row = rows.iData[z];
        let iQID = row["iQID"];
        let CertificateName = row["Name"];
        certificatesoption += '<option value="' + iQID + '">' + CertificateName + '</option>\n';
    }
    certificatesoption += '</optgroup>';
    jQuery('#SelectCertificate').append(certificatesoption);
}
