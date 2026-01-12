using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.Security;
using System.Web.Script.Services;
using System.Web.Services;
using System.ServiceModel.Web;
using System.Web.Script.Serialization;

namespace DMC_System.iServices.Core.Cnt
{
    /// <summary>
    /// Summary description for Contacts
    /// </summary>
    [WebService(Namespace = "http://dmc-eg.org/")]
    [WebServiceBinding(ConformsTo = WsiProfiles.BasicProfile1_1)]
    [System.ComponentModel.ToolboxItem(false)]
    // To allow this Web Service to be called from script, using ASP.NET AJAX, uncomment the following line. 
    [System.Web.Script.Services.ScriptService]
    public class Contacts : System.Web.Services.WebService
    {
        string LanguageCode = "en-us";
        string LanguageDirection = "ltr";
        string Hallmark = DMC_System.Properties.Settings.Default.Hallmark;
        iCore.Settings.Languages languages;

        public Contacts()
        {
            languages = new iCore.Settings.Languages(Hallmark);
        }


        [WebMethod(EnableSession = true)]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string GetOrigin(string[] Credential, string[] Data)
        {
            string result = "";

            #region Security
            string MachineName = HttpContext.Current.Server.MachineName;

            iCore.Encryption.String.Low low = new iCore.Encryption.String.Low();

            string ClientHallmark = Credential[0];
            string ClientMachineName = Credential[1];
            string UserName = Credential[2].Trim();
            iCode.ValidateClient validateClient = new iCode.ValidateClient(ClientHallmark, ClientMachineName, UserName);

            if (!validateClient.IsValidated())
            {
                result = "{\"iClass\":\"Warning\", \"iMessage\":\"Error in application " + ClientHallmark + "\"}";
                return result;
            }


            try
            {
                if (!validateClient.IsUserValidated())
                {
                    result = "{\"iClass\":\"Danger\", \"iMessage\":\"Security " + UserName + ".\"}";
                    return result;
                }
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Warning\", \"iMessage\":\"Error in application " + e.Message + "\"}";
                return result;
            }
            #endregion


            languages.ReadCookies(out this.LanguageCode, out this.LanguageDirection);
            // System.Guid? iQID, System.Guid? PeriodQID, System.Guid? iAccountQID
            #region Paramater
            System.Guid? iQID = null;
            if (Data[0].Length != 0)
                iQID = new Guid(Data[0]);

            System.Guid? BirthZoneQID = null;
            if (Data[1].Length != 0)
                BirthZoneQID = new Guid(Data[1]);

            System.Guid? MaritalQID = null;
            if (Data[1].Length != 0)
                MaritalQID = new Guid(Data[1]);

            System.Guid? ReligionQID = null;
            if (Data[2].Length != 0)
                ReligionQID = new Guid(Data[2]);

            System.Guid? NationalityQID = null;
            if (Data[3].Length != 0)
                NationalityQID = new Guid(Data[3]);

            System.Guid? MilitaryQID = null;
            if (Data[4].Length != 0)
                MilitaryQID = new Guid(Data[4]);

            System.Guid? BusinessQID = null;
            if (Data[5].Length != 0)
                BusinessQID = new Guid(Data[5]);

            System.Guid? BloodGroupQID = null;
            if (Data[6].Length != 0)
                BloodGroupQID = new Guid(Data[6]);

            System.Guid? JobQID = null;
            if (Data[7].Length != 0)
                JobQID = new Guid(Data[7]);

            System.Guid? SecondNationalityQID = null;
            if (Data[8].Length != 0)
                SecondNationalityQID = new Guid(Data[8]);

            System.Guid? ZoneQID = null;
            if (Data[9].Length != 0)
                ZoneQID = new Guid(Data[9]);

            System.Guid? ClassQID = null;
            if (Data[10].Length != 0)
                ClassQID = new Guid(Data[10]);

            System.Guid? CategoryQID = null;
            if (Data[11].Length != 0)
                CategoryQID = new Guid(Data[11]);

            System.Guid? DivisionQID = null;
            if (Data[12].Length != 0)
                DivisionQID = new Guid(Data[12]);

            System.Guid? SectorQID = null;
            if (Data[13].Length != 0)
                SectorQID = new Guid(Data[13]);

            System.Guid? SectionQID = null;
            if (Data[14].Length != 0)
                SectionQID = new Guid(Data[14]);

            System.Guid? GroupQID = null;
            if (Data[15].Length != 0)
                GroupQID = new Guid(Data[15]);

            System.Guid? TemplateQID = null;
            if (Data[16].Length != 0)
                TemplateQID = new Guid(Data[16]);

            System.Guid? RepQID = null;
            if (Data[17].Length != 0)
                RepQID = new Guid(Data[17]);

            System.Guid? iAccountQID = null;
            if (Data[18].Length != 0)
                iAccountQID = new Guid(Data[18]);

            System.Data.DataRow iAcc;

            if (HttpContext.Current.Session["iAcc"] == null)
            {
                result = "{\"iClass\":\"Warning\", \"iAction\":\"Redirect\", \"iMessage\":\"Please select account first\"}";
                return result;
            }
            else
            {
                iAcc = (System.Data.DataRow)HttpContext.Current.Session["iAcc"];
            }
            iAccountQID = (Guid)iAcc["iQID"];
            #endregion

            iCore.Cnt.iCnt_Contacts Contacts = new iCore.Cnt.iCnt_Contacts(Hallmark);

            string iMessageText = "";
            System.Data.DataTable dataTable = null;

            try
            {
                #region GetOrigin
                dataTable = Contacts.GetOrigin(
                    iQID,
                    BirthZoneQID,
                    MaritalQID,
                    ReligionQID,
                    NationalityQID,
                    MilitaryQID,
                    BusinessQID,
                    BloodGroupQID,
                    JobQID,
                    SecondNationalityQID,
                    ZoneQID,
                    ClassQID,
                    CategoryQID,
                    DivisionQID,
                    SectorQID,
                    SectionQID,
                    GroupQID,
                    TemplateQID,
                    RepQID,
                    iAccountQID);
                #endregion
                iMessageText = "Number of effected rows is " + dataTable.Rows.Count.ToString();
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }


            JavaScriptSerializer Js = new JavaScriptSerializer();
            List<Dictionary<string, string>> rows = new List<Dictionary<string, string>>();
            Dictionary<string, string> row;


            foreach (System.Data.DataRow dr in dataTable.Rows)
            {
                row = new Dictionary<string, string>();

                foreach (System.Data.DataColumn dc in dataTable.Columns)
                {
                    if (!Accept(dc.ColumnName))
                        continue;
                    row.Add(dc.ColumnName, dr[dc.ColumnName].ToString());
                }

                rows.Add(row);
            }



            result = "{\"iClass\":\"Success\", \"iMessage\":\"" + iMessageText + "\",\n";
            result += "\"iData\":";
            result += Js.Serialize(rows);
            result += "\n}";

            return result;
        }


        [WebMethod(EnableSession = true)]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string GetView(string[] Credential, string[] Data)
        {
            string result = "";

            #region Security
            string MachineName = HttpContext.Current.Server.MachineName;

            iCore.Encryption.String.Low low = new iCore.Encryption.String.Low();

            string ClientHallmark = Credential[0];
            string ClientMachineName = Credential[1];
            string UserName = Credential[2].Trim();
            iCode.ValidateClient validateClient = new iCode.ValidateClient(ClientHallmark, ClientMachineName, UserName);

            if (!validateClient.IsValidated())
            {
                result = "{\"iClass\":\"Warning\", \"iMessage\":\"Error in application " + ClientHallmark + "\"}";
                return result;
            }


            try
            {
                if (!validateClient.IsUserValidated())
                {
                    result = "{\"iClass\":\"Danger\", \"iMessage\":\"Security " + UserName + ".\"}";
                    return result;
                }
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Warning\", \"iMessage\":\"Error in application " + e.Message + "\"}";
                return result;
            }
            #endregion


            languages.ReadCookies(out this.LanguageCode, out this.LanguageDirection);

            #region Paramater
            System.Guid? iQID = null;
            if (Data[0].Length != 0)
                iQID = new Guid(Data[0]);

            System.Guid? BirthZoneQID = null;
            if (Data[1].Length != 0)
                BirthZoneQID = new Guid(Data[1]);

            System.Guid? MaritalQID = null;
            if (Data[1].Length != 0)
                MaritalQID = new Guid(Data[1]);

            System.Guid? ReligionQID = null;
            if (Data[2].Length != 0)
                ReligionQID = new Guid(Data[2]);

            System.Guid? NationalityQID = null;
            if (Data[3].Length != 0)
                NationalityQID = new Guid(Data[3]);

            System.Guid? MilitaryQID = null;
            if (Data[4].Length != 0)
                MilitaryQID = new Guid(Data[4]);

            System.Guid? BusinessQID = null;
            if (Data[5].Length != 0)
                BusinessQID = new Guid(Data[5]);

            System.Guid? BloodGroupQID = null;
            if (Data[6].Length != 0)
                BloodGroupQID = new Guid(Data[6]);

            System.Guid? JobQID = null;
            if (Data[7].Length != 0)
                JobQID = new Guid(Data[7]);

            System.Guid? SecondNationalityQID = null;
            if (Data[8].Length != 0)
                SecondNationalityQID = new Guid(Data[8]);

            System.Guid? ZoneQID = null;
            if (Data[9].Length != 0)
                ZoneQID = new Guid(Data[9]);

            System.Guid? ClassQID = null;
            if (Data[10].Length != 0)
                ClassQID = new Guid(Data[10]);

            System.Guid? CategoryQID = null;
            if (Data[11].Length != 0)
                CategoryQID = new Guid(Data[11]);

            System.Guid? DivisionQID = null;
            if (Data[12].Length != 0)
                DivisionQID = new Guid(Data[12]);

            System.Guid? SectorQID = null;
            if (Data[13].Length != 0)
                SectorQID = new Guid(Data[13]);

            System.Guid? SectionQID = null;
            if (Data[14].Length != 0)
                SectionQID = new Guid(Data[14]);

            System.Guid? GroupQID = null;
            if (Data[15].Length != 0)
                GroupQID = new Guid(Data[15]);

            System.Guid? TemplateQID = null;
            if (Data[16].Length != 0)
                TemplateQID = new Guid(Data[16]);

            System.Guid? RepQID = null;
            if (Data[17].Length != 0)
                RepQID = new Guid(Data[17]);

            System.Guid? iAccountQID = null;
            if (Data[18].Length != 0)
                iAccountQID = new Guid(Data[18]);


            System.Data.DataRow iAcc;

            if (HttpContext.Current.Session["iAcc"] == null)
            {
                result = "{\"iClass\":\"Warning\", \"iAction\":\"Redirect\", \"iMessage\":\"Please select account first\"}";
                return result;
            }
            else
            {
                iAcc = (System.Data.DataRow)HttpContext.Current.Session["iAcc"];
            }
            iAccountQID = (Guid)iAcc["iQID"];
            #endregion

            iCore.Cnt.iCnt_Contacts Contacts = new iCore.Cnt.iCnt_Contacts(Hallmark);

            string iMessageText = "";

            try
            {
                #region GetView
                Contacts.GetView(
                    iQID,
                    BirthZoneQID,
                    MaritalQID,
                    ReligionQID,
                    NationalityQID,
                    MilitaryQID,
                    BusinessQID,
                    BloodGroupQID,
                    JobQID,
                    SecondNationalityQID,
                    ZoneQID,
                    ClassQID,
                    CategoryQID,
                    DivisionQID,
                    SectorQID,
                    SectionQID,
                    GroupQID,
                    TemplateQID,
                    RepQID,
                    iAccountQID);
                #endregion
                iMessageText = "Number of effected rows is " + Contacts.Rows.Count.ToString();
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }


            JavaScriptSerializer Js = new JavaScriptSerializer();
            List<Dictionary<string, string>> rows = new List<Dictionary<string, string>>();
            Dictionary<string, string> row;


            foreach (System.Data.DataRow dr in Contacts.Rows)
            {
                row = new Dictionary<string, string>();

                foreach (System.Data.DataColumn dc in Contacts.Columns)
                {
                    if (!Accept(dc.ColumnName))
                        continue;
                    row.Add(dc.ColumnName, dr[dc.ColumnName].ToString());
                }

                rows.Add(row);
            }



            result = "{\"iClass\":\"Success\", \"iMessage\":\"" + iMessageText + "\",\n";
            result += "\"iData\":";
            result += Js.Serialize(rows);
            result += "\n}";

            return result;
        }



        [WebMethod(EnableSession = true)]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string iCnt_Contacts_Sp_Qry_SelectCommend(string[] Credential, string[] Data)
        {
            string result = "";

            #region Security
            string MachineName = HttpContext.Current.Server.MachineName;
            iCore.Encryption.String.Low low = new iCore.Encryption.String.Low();

            string ClientHallmark = Credential[0];
            string ClientMachineName = Credential[1];
            string UserName = Credential[2].Trim();
            iCode.ValidateClient validateClient = new iCode.ValidateClient(ClientHallmark, ClientMachineName, UserName);

            if (!validateClient.IsValidated())
            {
                result = "{\"iClass\":\"Warning\", \"iMessage\":\"Error in application " + ClientHallmark + "\"}";
                return result;
            }


            try
            {
                if (!validateClient.IsUserValidated())
                {
                    result = "{\"iClass\":\"Danger\", \"iMessage\":\"Security " + UserName + ".\"}";
                    return result;
                }
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Warning\", \"iMessage\":\"Error in application " + e.Message + "\"}";
                return result;
            }

            try
            {
                ClientMachineName = low.Decrypt(ClientMachineName, Hallmark);
                ClientHallmark = low.Decrypt(ClientHallmark, Hallmark);
                UserName = Credential[2].Trim();
                UserName = low.Decrypt(UserName, Hallmark);

                if (UserName != HttpContext.Current.User.Identity.Name)
                {
                    result = "{\"iClass\":\"Danger\", \"iMessage\":\"Security " + UserName + ".\"}";
                    return result;
                }
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Warning\", \"iMessage\":\"Error in application " + e.Message + "\"}";
                return result;
            }
            #endregion


            languages.ReadCookies(out this.LanguageCode, out this.LanguageDirection);

            #region Paramater
            System.Int32 iAffectedRowsNo = 0;
            System.Guid? iSession = null;
            System.String iLang = this.LanguageCode;
            System.Int32? iProcess = null;

            System.Guid? iQID = null;
            if (Data[0].Length != 0)
                iQID = new Guid(Data[0]);

            System.Guid? BirthZoneQID = null;
            if (Data[1].Length != 0)
                BirthZoneQID = new Guid(Data[1]);

            System.Guid? MaritalQID = null;
            if (Data[2].Length != 0)
                MaritalQID = new Guid(Data[2]);

            System.Guid? ReligionQID = null;
            if (Data[3].Length != 0)
                ReligionQID = new Guid(Data[3]);

            System.Guid? NationalityQID = null;
            if (Data[4].Length != 0)
                NationalityQID = new Guid(Data[4]);

            System.Guid? MilitaryQID = null;
            if (Data[5].Length != 0)
                MilitaryQID = new Guid(Data[5]);

            System.Guid? BusinessQID = null;
            if (Data[6].Length != 0)
                BusinessQID = new Guid(Data[6]);

            System.Guid? BloodGroupQID = null;
            if (Data[7].Length != 0)
                BloodGroupQID = new Guid(Data[7]);

            System.Guid? JobQID = null;
            if (Data[8].Length != 0)
                JobQID = new Guid(Data[8]);

            System.Guid? SecondNationalityQID = null;
            if (Data[9].Length != 0)
                SecondNationalityQID = new Guid(Data[9]);

            System.Guid? ZoneQID = null;
            if (Data[10].Length != 0)
                ZoneQID = new Guid(Data[10]);

            System.Guid? ClassQID = null;
            if (Data[11].Length != 0)
                ClassQID = new Guid(Data[11]);

            System.Guid? CategoryQID = null;
            if (Data[12].Length != 0)
                CategoryQID = new Guid(Data[12]);

            System.Guid? DivisionQID = null;
            if (Data[13].Length != 0)
                DivisionQID = new Guid(Data[13]);

            System.Guid? SectorQID = null;
            if (Data[14].Length != 0)
                SectorQID = new Guid(Data[14]);

            System.Guid? SectionQID = null;
            if (Data[15].Length != 0)
                SectionQID = new Guid(Data[15]);

            System.Guid? GroupQID = null;
            if (Data[16].Length != 0)
                GroupQID = new Guid(Data[16]);

            System.Guid? TemplateQID = null;
            if (Data[17].Length != 0)
                TemplateQID = new Guid(Data[17]);

            System.Guid? RepQID = null;
            if (Data[18] != null && Data[18].Length != 0)
                RepQID = new Guid(Data[18]);


            System.Guid? iAccountQID = null;
            System.String iUser = UserName;
            System.Int32? iMessage = null;
            System.String iMessageText = null;

            System.String Top = null;
            if (Data[19].Length != 0)
                Top = Data[19];

            System.String Where = null;
            if (Data[20].Length != 0)
                Where = Data[20];


            System.String Keyword = null;
            if (Data[21].Length != 0)
                Keyword = Data[21];


            System.String Order = null;
            if (Data[22].Length != 0)
                Order = Data[22];

            //System.String WhereREP = null;
            //if (Data[23].Length != 0)
            //  WhereREP = Data[23];

            System.Data.DataRow iAcc;
            if (HttpContext.Current.Session["iAcc"] == null)
            {
                result = "{\"iClass\":\"Warning\", \"iAction\":\"Redirect\", \"iMessage\":\"Please select account first\"}";
                return result;
            }
            else
            {
                iAcc = (System.Data.DataRow)HttpContext.Current.Session["iAcc"];
                iAccountQID = (Guid)iAcc["iQID"];
            }
            #endregion

            iCore.Cnt.iCnt_Contacts Contacts = new iCore.Cnt.iCnt_Contacts(Hallmark);


            #region Contacts
            try
            {
                #region iCnt_Contacts_Sp_Qry  
                Contacts.iCnt_Contacts_Sp_Qry(

             ref iAffectedRowsNo,
             iSession,
             iLang,
             ref iProcess,
             iQID,
             BirthZoneQID,
             MaritalQID,
             ReligionQID,
             NationalityQID,
             MilitaryQID,
             BusinessQID,
             BloodGroupQID,
             JobQID,
             SecondNationalityQID,
             ZoneQID,
             ClassQID,
             CategoryQID,
             DivisionQID,
             SectorQID,
             SectionQID,
             GroupQID,
             TemplateQID,
             RepQID,
             iAccountQID,
             iUser,
             ref iMessage,
             ref iMessageText,
             Top,
             Where,
             Keyword,
             Order);
                #endregion
                if (iMessageText != null)
                    iMessageText = "Number of effected rows is " + iAffectedRowsNo.ToString();
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }


            JavaScriptSerializer Js = new JavaScriptSerializer();
            List<Dictionary<string, string>> rows = new List<Dictionary<string, string>>();
            Dictionary<string, string> row;


            foreach (System.Data.DataRow dr in Contacts.Rows)
            {
                row = new Dictionary<string, string>();
                byte Dec = 0;

                foreach (System.Data.DataColumn dc in Contacts.Columns)
                {
                    if (!Accept_SelectCommend(dc.ColumnName))
                        continue;
                    //row.Add(dc.ColumnName, dr[dc.ColumnName].ToString());

                    object data = dr[dc.ColumnName];
                    string datastring = "";
                    if (dc.ColumnName == "Decimal")
                        Dec = System.Convert.ToByte(data);

                    if (dc.ColumnName == "DateTime")
                    {
                        iCode.FormatDataType formatDataType = new iCode.FormatDataType(dc);
                        datastring = formatDataType.GetDateTimeValue(data);
                    }
                    else
                        datastring = data.ToString();


                    row.Add(dc.ColumnName, datastring);
                }

                rows.Add(row);
            }
            #endregion


            #region TotalRecordsNo
            int TotalRecordsNo = 0;

            try
            {
                #region iCnt_Contacts_Sp_Qry  
                TotalRecordsNo = Contacts.iCnt_Contacts_Fn_Count(null);
                #endregion
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }


            #endregion

            #region RecordsNo
            int RecordsNo = iAffectedRowsNo;
            #endregion

            #region ResultOfRecords
            int? ResultOfRecords = 0;
            try
            {
                #region iCnt_Contacts_Sp_Qry_Count  
                Contacts.iCnt_Contacts_Sp_Qry_Count(
                                     ref iAffectedRowsNo,
                                     iSession,
                                     iLang,
                                     ref iProcess,
                                     iQID,
                                     BirthZoneQID,
                                     MaritalQID,
                                     ReligionQID,
                                     NationalityQID,
                                     MilitaryQID,
                                     BusinessQID,
                                     BloodGroupQID,
                                     JobQID,
                                     SecondNationalityQID,
                                     ZoneQID,
                                     ClassQID,
                                     CategoryQID,
                                     DivisionQID,
                                     SectorQID,
                                     SectionQID,
                                     GroupQID,
                                     TemplateQID,
                                     RepQID,
                                     iAccountQID,
                                     iUser,
                                     ref iMessage,
                                     ref iMessageText,
                                     Where,
                                     Keyword,
                                     ref ResultOfRecords);
                #endregion
                if (iMessageText != null)
                    iMessageText = "Number of effected rows is " + iAffectedRowsNo.ToString();
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }


            #endregion

            iCore.Cnt.iCnt_Reps cnt_Reps = new iCore.Cnt.iCnt_Reps(Hallmark);

            #region cnt_Reps
            string WhereREP = null;
            cnt_Reps.iCnt_Reps_Sp_Qry
                                (ref iAffectedRowsNo,
                                        iSession,
                                        iLang,
                                        ref iProcess, null, iAccountQID, UserName, ref iMessage, ref iMessageText, Top, WhereREP, Keyword, Order);

            List<Dictionary<string, string>> repsrows = new List<Dictionary<string, string>>();
            Dictionary<string, string> repsrow;


            foreach (System.Data.DataRow dr in cnt_Reps.Rows)
            {
                repsrow = new Dictionary<string, string>();

                foreach (System.Data.DataColumn dc in cnt_Reps.Columns)
                {
                    iCode.FormatDataType formatDataType = new iCode.FormatDataType(dc);
                    if (AcceptReps(dc.ColumnName))
                        repsrow.Add(dc.ColumnName, formatDataType.GetValue(dr[dc.ColumnName]));
                }

                repsrows.Add(repsrow);
            }
            #endregion

            List<System.Xml.XmlNode> langs = languages.GetLanguages();

            #region langs

            List<Dictionary<string, string>> langsrows = new List<Dictionary<string, string>>();

            Dictionary<string, string> langrow;

            foreach (System.Xml.XmlNode l in langs)
            {
                langrow = new Dictionary<string, string>();
                langrow.Add("NodeName", l.Name);
                langrow.Add("Name", l.Attributes["Name"].Value);
                langrow.Add("NaturalName", l.Attributes["NaturalName"].Value);
                langrow.Add("Class", l.Attributes["Class"].Value);
                langrow.Add("Icon", l.Attributes["Icon"].Value);
                langrow.Add("NativeName", l.Attributes["NativeName"].Value);
                langsrows.Add(langrow);
            }
            #endregion

            List<Dictionary<string, string>> Localizerows = new List<Dictionary<string, string>>();
            Dictionary<string, string> Localizerow;
            if (iQID != null)
            {

                iCore.Sys.iSys_TableLocalizations TableLocalizations = new iCore.Sys.iSys_TableLocalizations(Hallmark);

                TableLocalizations.iSys_TableLocalizations_Sp_Query(iSession, null, ref iProcess, null, "[iCnt].[Contacts]", iQID, null, null, null, null,
                                                                              null, iAccountQID, null, ref iMessage, ref iMessageText, null, null, null, null, null);

                foreach (System.Data.DataRow dr in TableLocalizations.Rows)
                {
                    Localizerow = new Dictionary<string, string>();

                    foreach (System.Data.DataColumn dc in TableLocalizations.Columns)
                    {
                        if (AcceptLocalizations(dc.ColumnName))
                            Localizerow.Add(dc.ColumnName, dr[dc.ColumnName].ToString());
                    }

                    Localizerows.Add(Localizerow);
                }
            }



            result = "{\"iClass\":\"Success\", \"iMessage\":\"" + iMessageText + "\",\n";
            result += "\"iData\":";
            result += Js.Serialize(rows);

            if (iQID == null)
            {
                result += ",\"iDataLang\":";
                result += Js.Serialize(langsrows);
                result += ",\"iDataReps\":";
                result += Js.Serialize(repsrows);
                result += ",\"TotalRecordsNo\":";
                result += TotalRecordsNo.ToString();
                result += ",\"RecordsNo\":";
                result += RecordsNo.ToString();
                result += ",\"ResultOfRecords\":";
                result += ResultOfRecords.ToString();
            }
            else
            {
                result += ",\"iDataLocalize\":";
                result += Js.Serialize(Localizerows);
            }

            result += "\n}";

            return result;
        }


        [WebMethod(EnableSession = true)]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string iCnt_Contacts_Sp_Qry(string[] Credential, string[] Data)
        {
            string result = "";

            #region Security
            string MachineName = HttpContext.Current.Server.MachineName;
            iCore.Encryption.String.Low low = new iCore.Encryption.String.Low();

            string ClientHallmark = Credential[0];
            string ClientMachineName = Credential[1];
            string UserName = Credential[2].Trim();
            iCode.ValidateClient validateClient = new iCode.ValidateClient(ClientHallmark, ClientMachineName, UserName);

            if (!validateClient.IsValidated())
            {
                result = "{\"iClass\":\"Warning\", \"iMessage\":\"Error in application " + ClientHallmark + "\"}";
                return result;
            }


            try
            {
                if (!validateClient.IsUserValidated())
                {
                    result = "{\"iClass\":\"Danger\", \"iMessage\":\"Security " + UserName + ".\"}";
                    return result;
                }
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Warning\", \"iMessage\":\"Error in application " + e.Message + "\"}";
                return result;
            }

            try
            {
                ClientMachineName = low.Decrypt(ClientMachineName, Hallmark);
                ClientHallmark = low.Decrypt(ClientHallmark, Hallmark);
                UserName = Credential[2].Trim();
                UserName = low.Decrypt(UserName, Hallmark);

                if (UserName != HttpContext.Current.User.Identity.Name)
                {
                    result = "{\"iClass\":\"Danger\", \"iMessage\":\"Security " + UserName + ".\"}";
                    return result;
                }
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Warning\", \"iMessage\":\"Error in application " + e.Message + "\"}";
                return result;
            }
            #endregion


            languages.ReadCookies(out this.LanguageCode, out this.LanguageDirection);

            #region Paramater
            System.Int32 iAffectedRowsNo = 0;
            System.Guid? iSession = null;
            System.String iLang = this.LanguageCode;
            System.Int32? iProcess = null;

            System.Guid? iQID = null;
            if (Data[0].Length != 0)
                iQID = new Guid(Data[0]);

            System.Guid? BirthZoneQID = null;
            if (Data[1].Length != 0)
                BirthZoneQID = new Guid(Data[1]);

            System.Guid? MaritalQID = null;
            if (Data[2].Length != 0)
                MaritalQID = new Guid(Data[2]);

            System.Guid? ReligionQID = null;
            if (Data[3].Length != 0)
                ReligionQID = new Guid(Data[3]);

            System.Guid? NationalityQID = null;
            if (Data[4].Length != 0)
                NationalityQID = new Guid(Data[4]);

            System.Guid? MilitaryQID = null;
            if (Data[5].Length != 0)
                MilitaryQID = new Guid(Data[5]);

            System.Guid? BusinessQID = null;
            if (Data[6].Length != 0)
                BusinessQID = new Guid(Data[6]);

            System.Guid? BloodGroupQID = null;
            if (Data[7].Length != 0)
                BloodGroupQID = new Guid(Data[7]);

            System.Guid? JobQID = null;
            if (Data[8].Length != 0)
                JobQID = new Guid(Data[8]);

            System.Guid? SecondNationalityQID = null;
            if (Data[9].Length != 0)
                SecondNationalityQID = new Guid(Data[9]);

            System.Guid? ZoneQID = null;
            if (Data[10].Length != 0)
                ZoneQID = new Guid(Data[10]);

            System.Guid? ClassQID = null;
            if (Data[11].Length != 0)
                ClassQID = new Guid(Data[11]);

            System.Guid? CategoryQID = null;
            if (Data[12].Length != 0)
                CategoryQID = new Guid(Data[12]);

            System.Guid? DivisionQID = null;
            if (Data[13].Length != 0)
                DivisionQID = new Guid(Data[13]);

            System.Guid? SectorQID = null;
            if (Data[14].Length != 0)
                SectorQID = new Guid(Data[14]);

            System.Guid? SectionQID = null;
            if (Data[15].Length != 0)
                SectionQID = new Guid(Data[15]);

            System.Guid? GroupQID = null;
            if (Data[16].Length != 0)
                GroupQID = new Guid(Data[16]);

            System.Guid? TemplateQID = null;
            if (Data[17].Length != 0)
                TemplateQID = new Guid(Data[17]);

            System.Guid? RepQID = null;
            if (Data[18] != null && Data[18].Length != 0)
                RepQID = new Guid(Data[18]);


            System.Guid? iAccountQID = null;
            System.String iUser = UserName;
            System.Int32? iMessage = null;
            System.String iMessageText = null;

            System.String Top = null;
            if (Data[19].Length != 0)
                Top = Data[19];

            System.String Where = null;
            if (Data[20].Length != 0)
                Where = Data[20];


            System.String Keyword = null;
            if (Data[21].Length != 0)
                Keyword = Data[21];


            System.String Order = null;
            if (Data[22].Length != 0)
                Order = Data[22];

            //System.String WhereREP = null;
            //if (Data[23].Length != 0)
            //  WhereREP = Data[23];

            System.Data.DataRow iAcc;
            if (HttpContext.Current.Session["iAcc"] == null)
            {
                result = "{\"iClass\":\"Warning\", \"iAction\":\"Redirect\", \"iMessage\":\"Please select account first\"}";
                return result;
            }
            else
            {
                iAcc = (System.Data.DataRow)HttpContext.Current.Session["iAcc"];
                iAccountQID = (Guid)iAcc["iQID"];
            }
            #endregion

            iCore.Cnt.iCnt_Contacts Contacts = new iCore.Cnt.iCnt_Contacts(Hallmark);


            #region Contacts
            try
            {
                #region iCnt_Contacts_Sp_Qry  
                Contacts.iCnt_Contacts_Sp_Qry(

             ref iAffectedRowsNo,
             iSession,
             iLang,
             ref iProcess,
             iQID,
             BirthZoneQID,
             MaritalQID,
             ReligionQID,
             NationalityQID,
             MilitaryQID,
             BusinessQID,
             BloodGroupQID,
             JobQID,
             SecondNationalityQID,
             ZoneQID,
             ClassQID,
             CategoryQID,
             DivisionQID,
             SectorQID,
             SectionQID,
             GroupQID,
             TemplateQID,
             RepQID,
             iAccountQID,
             iUser,
             ref iMessage,
             ref iMessageText,
             Top,
             Where,
             Keyword,
             Order);
                #endregion
                if (iMessageText != null)
                    iMessageText = "Number of effected rows is " + iAffectedRowsNo.ToString();
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }


            JavaScriptSerializer Js = new JavaScriptSerializer();
            List<Dictionary<string, string>> rows = new List<Dictionary<string, string>>();
            Dictionary<string, string> row;


            foreach (System.Data.DataRow dr in Contacts.Rows)
            {
                row = new Dictionary<string, string>();
                byte Dec = 0;

                foreach (System.Data.DataColumn dc in Contacts.Columns)
                {
                    if (!Accept(dc.ColumnName))
                        continue;
                    //row.Add(dc.ColumnName, dr[dc.ColumnName].ToString());

                    object data = dr[dc.ColumnName];
                    string datastring = "";
                    if (dc.ColumnName == "Decimal")
                        Dec = System.Convert.ToByte(data);

                    if (dc.ColumnName == "DateTime")
                    {
                        iCode.FormatDataType formatDataType = new iCode.FormatDataType(dc);
                        datastring = formatDataType.GetDateTimeValue(data);
                    }
                    else
                        datastring = data.ToString();


                    row.Add(dc.ColumnName, datastring);
                }

                rows.Add(row);
            }
            #endregion


            #region TotalRecordsNo
            int TotalRecordsNo = 0;

            try
            {
                #region iCnt_Contacts_Sp_Qry  
                TotalRecordsNo = Contacts.iCnt_Contacts_Fn_Count(null);
                #endregion
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }


            #endregion

            #region RecordsNo
            int RecordsNo = iAffectedRowsNo;
            #endregion

            #region ResultOfRecords
            int? ResultOfRecords = 0;
            try
            {
                #region iCnt_Contacts_Sp_Qry_Count  
                Contacts.iCnt_Contacts_Sp_Qry_Count(
                                     ref iAffectedRowsNo,
                                     iSession,
                                     iLang,
                                     ref iProcess,
                                     iQID,
                                     BirthZoneQID,
                                     MaritalQID,
                                     ReligionQID,
                                     NationalityQID,
                                     MilitaryQID,
                                     BusinessQID,
                                     BloodGroupQID,
                                     JobQID,
                                     SecondNationalityQID,
                                     ZoneQID,
                                     ClassQID,
                                     CategoryQID,
                                     DivisionQID,
                                     SectorQID,
                                     SectionQID,
                                     GroupQID,
                                     TemplateQID,
                                     RepQID,
                                     iAccountQID,
                                     iUser,
                                     ref iMessage,
                                     ref iMessageText,
                                     Where,
                                     Keyword,
                                     ref ResultOfRecords);
                #endregion
                if (iMessageText != null)
                    iMessageText = "Number of effected rows is " + iAffectedRowsNo.ToString();
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }


            #endregion

            iCore.Cnt.iCnt_Reps cnt_Reps = new iCore.Cnt.iCnt_Reps(Hallmark);

            #region cnt_Reps
            string WhereREP = null;
            cnt_Reps.iCnt_Reps_Sp_Qry
                                (ref iAffectedRowsNo,
                                        iSession,
                                        iLang,
                                        ref iProcess, null, iAccountQID, UserName, ref iMessage, ref iMessageText, Top, WhereREP, Keyword, Order);

            List<Dictionary<string, string>> repsrows = new List<Dictionary<string, string>>();
            Dictionary<string, string> repsrow;


            foreach (System.Data.DataRow dr in cnt_Reps.Rows)
            {
                repsrow = new Dictionary<string, string>();

                foreach (System.Data.DataColumn dc in cnt_Reps.Columns)
                {
                    iCode.FormatDataType formatDataType = new iCode.FormatDataType(dc);
                    if (AcceptReps(dc.ColumnName))
                        repsrow.Add(dc.ColumnName, formatDataType.GetValue(dr[dc.ColumnName]));
                }

                repsrows.Add(repsrow);
            }
            #endregion

            List<System.Xml.XmlNode> langs = languages.GetLanguages();

            #region langs

            List<Dictionary<string, string>> langsrows = new List<Dictionary<string, string>>();

            Dictionary<string, string> langrow;

            foreach (System.Xml.XmlNode l in langs)
            {
                langrow = new Dictionary<string, string>();
                langrow.Add("NodeName", l.Name);
                langrow.Add("Name", l.Attributes["Name"].Value);
                langrow.Add("NaturalName", l.Attributes["NaturalName"].Value);
                langrow.Add("Class", l.Attributes["Class"].Value);
                langrow.Add("Icon", l.Attributes["Icon"].Value);
                langrow.Add("NativeName", l.Attributes["NativeName"].Value);
                langsrows.Add(langrow);
            }
            #endregion

            List<Dictionary<string, string>> Localizerows = new List<Dictionary<string, string>>();
            Dictionary<string, string> Localizerow;
            if (iQID != null)
            {

                iCore.Sys.iSys_TableLocalizations TableLocalizations = new iCore.Sys.iSys_TableLocalizations(Hallmark);

                TableLocalizations.iSys_TableLocalizations_Sp_Query(iSession, null, ref iProcess, null, "[iCnt].[Contacts]", iQID, null, null, null, null,
                                                                              null, iAccountQID, null, ref iMessage, ref iMessageText, null, null, null, null, null);

                foreach (System.Data.DataRow dr in TableLocalizations.Rows)
                {
                    Localizerow = new Dictionary<string, string>();

                    foreach (System.Data.DataColumn dc in TableLocalizations.Columns)
                    {
                        if (AcceptLocalizations(dc.ColumnName))
                            Localizerow.Add(dc.ColumnName, dr[dc.ColumnName].ToString());
                    }

                    Localizerows.Add(Localizerow);
                }
            }



            result = "{\"iClass\":\"Success\", \"iMessage\":\"" + iMessageText + "\",\n";
            result += "\"iData\":";
            result += Js.Serialize(rows);

            if (iQID == null)
            {
                result += ",\"iDataLang\":";
                result += Js.Serialize(langsrows);
                result += ",\"iDataReps\":";
                result += Js.Serialize(repsrows);
                result += ",\"TotalRecordsNo\":";
                result += TotalRecordsNo.ToString();
                result += ",\"RecordsNo\":";
                result += RecordsNo.ToString();
                result += ",\"ResultOfRecords\":";
                result += ResultOfRecords.ToString();
            }
            else
            {
                result += ",\"iDataLocalize\":";
                result += Js.Serialize(Localizerows);
            }

            result += "\n}";

            return result;
        }

        [WebMethod(EnableSession = true)]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string iCnt_Contacts_Sp_PersonsQry(string[] Credential, string[] Data)
        {
            string result = "";

            #region Security
            string MachineName = HttpContext.Current.Server.MachineName;
            iCore.Encryption.String.Low low = new iCore.Encryption.String.Low();

            string ClientHallmark = Credential[0];
            string ClientMachineName = Credential[1];
            string UserName = Credential[2].Trim();
            iCode.ValidateClient validateClient = new iCode.ValidateClient(ClientHallmark, ClientMachineName, UserName);

            if (!validateClient.IsValidated())
            {
                result = "{\"iClass\":\"Warning\", \"iMessage\":\"Error in application " + ClientHallmark + "\"}";
                return result;
            }


            try
            {
                if (!validateClient.IsUserValidated())
                {
                    result = "{\"iClass\":\"Danger\", \"iMessage\":\"Security " + UserName + ".\"}";
                    return result;
                }
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Warning\", \"iMessage\":\"Error in application " + e.Message + "\"}";
                return result;
            }

            try
            {
                ClientMachineName = low.Decrypt(ClientMachineName, Hallmark);
                ClientHallmark = low.Decrypt(ClientHallmark, Hallmark);
                UserName = Credential[2].Trim();
                UserName = low.Decrypt(UserName, Hallmark);

                if (UserName != HttpContext.Current.User.Identity.Name)
                {
                    result = "{\"iClass\":\"Danger\", \"iMessage\":\"Security " + UserName + ".\"}";
                    return result;
                }
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Warning\", \"iMessage\":\"Error in application " + e.Message + "\"}";
                return result;
            }
            #endregion


            languages.ReadCookies(out this.LanguageCode, out this.LanguageDirection);

            #region Paramater
            System.Int32 iAffectedRowsNo = 0;
            System.Guid? iSession = null;
            System.String iLang = this.LanguageCode;
            System.Int32? iProcess = null;

            System.Guid? iQID = null;
            if (Data[0].Length != 0)
                iQID = new Guid(Data[0]);

            System.Guid? BirthZoneQID = null;
            if (Data[1].Length != 0)
                BirthZoneQID = new Guid(Data[1]);

            System.Guid? MaritalQID = null;
            if (Data[2].Length != 0)
                MaritalQID = new Guid(Data[2]);

            System.Guid? ReligionQID = null;
            if (Data[3].Length != 0)
                ReligionQID = new Guid(Data[3]);

            System.Guid? NationalityQID = null;
            if (Data[4].Length != 0)
                NationalityQID = new Guid(Data[4]);

            System.Guid? MilitaryQID = null;
            if (Data[5].Length != 0)
                MilitaryQID = new Guid(Data[5]);

            System.Guid? BusinessQID = null;
            if (Data[6].Length != 0)
                BusinessQID = new Guid(Data[6]);

            System.Guid? BloodGroupQID = null;
            if (Data[7].Length != 0)
                BloodGroupQID = new Guid(Data[7]);

            System.Guid? JobQID = null;
            if (Data[8].Length != 0)
                JobQID = new Guid(Data[8]);

            System.Guid? SecondNationalityQID = null;
            if (Data[9].Length != 0)
                SecondNationalityQID = new Guid(Data[9]);

            System.Guid? ZoneQID = null;
            if (Data[10].Length != 0)
                ZoneQID = new Guid(Data[10]);

            System.Guid? ClassQID = null;
            if (Data[11].Length != 0)
                ClassQID = new Guid(Data[11]);

            System.Guid? CategoryQID = null;
            if (Data[12].Length != 0)
                CategoryQID = new Guid(Data[12]);

            System.Guid? DivisionQID = null;
            if (Data[13].Length != 0)
                DivisionQID = new Guid(Data[13]);

            System.Guid? SectorQID = null;
            if (Data[14].Length != 0)
                SectorQID = new Guid(Data[14]);

            System.Guid? SectionQID = null;
            if (Data[15].Length != 0)
                SectionQID = new Guid(Data[15]);

            System.Guid? GroupQID = null;
            if (Data[16].Length != 0)
                GroupQID = new Guid(Data[16]);

            System.Guid? TemplateQID = null;
            if (Data[17].Length != 0)
                TemplateQID = new Guid(Data[17]);

            System.Guid? RepQID = null;
            if (Data[18] != null && Data[18].Length != 0)
                RepQID = new Guid(Data[18]);


            System.Guid? iAccountQID = null;
            System.String iUser = UserName;
            System.Int32? iMessage = null;
            System.String iMessageText = null;

            System.String Top = null;
            if (Data[19].Length != 0)
                Top = Data[19];

            System.String Where = null;
            if (Data[20].Length != 0)
                Where = Data[20];


            System.String Keyword = null;
            if (Data[21].Length != 0)
                Keyword = Data[21];


            System.String Order = null;
            if (Data[22].Length != 0)
                Order = Data[22];


            System.Data.DataRow iAcc;
            if (HttpContext.Current.Session["iAcc"] == null)
            {
                result = "{\"iClass\":\"Warning\", \"iAction\":\"Redirect\", \"iMessage\":\"Please select account first\"}";
                return result;
            }
            else
            {
                iAcc = (System.Data.DataRow)HttpContext.Current.Session["iAcc"];
                iAccountQID = (Guid)iAcc["iQID"];
            }
            #endregion

            iCore.Cnt.iCnt_Contacts Contacts = new iCore.Cnt.iCnt_Contacts(Hallmark);


            #region Contacts
            try
            {
                Where = "[RepQID] IN (SELECT [iQID] FROM [iCnt].[Reps] where [RepFlag] = 0)";
                #region iCnt_Contacts_Sp_Qry  
                Contacts.iCnt_Contacts_Sp_Qry(

             ref iAffectedRowsNo,
             iSession,
             iLang,
             ref iProcess,
             iQID,
             BirthZoneQID,
             MaritalQID,
             ReligionQID,
             NationalityQID,
             MilitaryQID,
             BusinessQID,
             BloodGroupQID,
             JobQID,
             SecondNationalityQID,
             ZoneQID,
             ClassQID,
             CategoryQID,
             DivisionQID,
             SectorQID,
             SectionQID,
             GroupQID,
             TemplateQID,
             RepQID,
             iAccountQID,
             iUser,
             ref iMessage,
             ref iMessageText,
             Top,
             Where,
             Keyword,
             Order);
                #endregion
                if (iMessageText != null)
                    iMessageText = "Number of effected rows is " + iAffectedRowsNo.ToString();
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }


            JavaScriptSerializer Js = new JavaScriptSerializer();
            List<Dictionary<string, string>> rows = new List<Dictionary<string, string>>();
            Dictionary<string, string> row;


            foreach (System.Data.DataRow dr in Contacts.Rows)
            {
                row = new Dictionary<string, string>();

                foreach (System.Data.DataColumn dc in Contacts.Columns)
                {
                    if (!Accept(dc.ColumnName))
                        continue;
                    row.Add(dc.ColumnName, dr[dc.ColumnName].ToString());
                }

                rows.Add(row);
            }
            #endregion


            #region TotalRecordsNo
            int TotalRecordsNo = 0;

            try
            {
                #region iCnt_Contacts_Sp_Qry  
                TotalRecordsNo = Contacts.iCnt_Contacts_Fn_Count(null);
                #endregion
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }


            #endregion

            #region RecordsNo
            int RecordsNo = iAffectedRowsNo;
            #endregion

            #region ResultOfRecords
            int? ResultOfRecords = 0;
            try
            {
                #region iCnt_Contacts_Sp_Qry_Count  
                Contacts.iCnt_Contacts_Sp_Qry_Count(
                                     ref iAffectedRowsNo,
                                     iSession,
                                     iLang,
                                     ref iProcess,
                                     iQID,
                                     BirthZoneQID,
                                     MaritalQID,
                                     ReligionQID,
                                     NationalityQID,
                                     MilitaryQID,
                                     BusinessQID,
                                     BloodGroupQID,
                                     JobQID,
                                     SecondNationalityQID,
                                     ZoneQID,
                                     ClassQID,
                                     CategoryQID,
                                     DivisionQID,
                                     SectorQID,
                                     SectionQID,
                                     GroupQID,
                                     TemplateQID,
                                     RepQID,
                                     iAccountQID,
                                     iUser,
                                     ref iMessage,
                                     ref iMessageText,
                                     Where,
                                     Keyword,
                                     ref ResultOfRecords);
                #endregion
                if (iMessageText != null)
                    iMessageText = "Number of effected rows is " + iAffectedRowsNo.ToString();
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }


            #endregion


            result = "{\"iClass\":\"Success\", \"iMessage\":\"" + iMessageText + "\",\n";
            result += "\"iData\":";
            result += Js.Serialize(rows);
            result += ",\"TotalRecordsNo\":";
            result += TotalRecordsNo.ToString();
            result += ",\"RecordsNo\":";
            result += RecordsNo.ToString();
            result += ",\"ResultOfRecords\":";
            result += ResultOfRecords.ToString();

            result += "\n}";

            return result;
        }


        [WebMethod(EnableSession = true)]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string iCnt_Contacts_Sp_VendorsQry(string[] Credential, string[] Data)
        {
            string result = "";

            #region Security
            string MachineName = HttpContext.Current.Server.MachineName;
            iCore.Encryption.String.Low low = new iCore.Encryption.String.Low();

            string ClientHallmark = Credential[0];
            string ClientMachineName = Credential[1];
            string UserName = Credential[2].Trim();
            iCode.ValidateClient validateClient = new iCode.ValidateClient(ClientHallmark, ClientMachineName, UserName);

            if (!validateClient.IsValidated())
            {
                result = "{\"iClass\":\"Warning\", \"iMessage\":\"Error in application " + ClientHallmark + "\"}";
                return result;
            }


            try
            {
                if (!validateClient.IsUserValidated())
                {
                    result = "{\"iClass\":\"Danger\", \"iMessage\":\"Security " + UserName + ".\"}";
                    return result;
                }
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Warning\", \"iMessage\":\"Error in application " + e.Message + "\"}";
                return result;
            }

            try
            {
                ClientMachineName = low.Decrypt(ClientMachineName, Hallmark);
                ClientHallmark = low.Decrypt(ClientHallmark, Hallmark);
                UserName = Credential[2].Trim();
                UserName = low.Decrypt(UserName, Hallmark);

                if (UserName != HttpContext.Current.User.Identity.Name)
                {
                    result = "{\"iClass\":\"Danger\", \"iMessage\":\"Security " + UserName + ".\"}";
                    return result;
                }
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Warning\", \"iMessage\":\"Error in application " + e.Message + "\"}";
                return result;
            }
            #endregion


            languages.ReadCookies(out this.LanguageCode, out this.LanguageDirection);

            #region Paramater
            System.Int32 iAffectedRowsNo = 0;
            System.Guid? iSession = null;
            System.String iLang = this.LanguageCode;
            System.Int32? iProcess = null;

            System.Guid? iQID = null;
            if (Data[0].Length != 0)
                iQID = new Guid(Data[0]);

            System.Guid? BirthZoneQID = null;
            if (Data[1].Length != 0)
                BirthZoneQID = new Guid(Data[1]);

            System.Guid? MaritalQID = null;
            if (Data[2].Length != 0)
                MaritalQID = new Guid(Data[2]);

            System.Guid? ReligionQID = null;
            if (Data[3].Length != 0)
                ReligionQID = new Guid(Data[3]);

            System.Guid? NationalityQID = null;
            if (Data[4].Length != 0)
                NationalityQID = new Guid(Data[4]);

            System.Guid? MilitaryQID = null;
            if (Data[5].Length != 0)
                MilitaryQID = new Guid(Data[5]);

            System.Guid? BusinessQID = null;
            if (Data[6].Length != 0)
                BusinessQID = new Guid(Data[6]);

            System.Guid? BloodGroupQID = null;
            if (Data[7].Length != 0)
                BloodGroupQID = new Guid(Data[7]);

            System.Guid? JobQID = null;
            if (Data[8].Length != 0)
                JobQID = new Guid(Data[8]);

            System.Guid? SecondNationalityQID = null;
            if (Data[9].Length != 0)
                SecondNationalityQID = new Guid(Data[9]);

            System.Guid? ZoneQID = null;
            if (Data[10].Length != 0)
                ZoneQID = new Guid(Data[10]);

            System.Guid? ClassQID = null;
            if (Data[11].Length != 0)
                ClassQID = new Guid(Data[11]);

            System.Guid? CategoryQID = null;
            if (Data[12].Length != 0)
                CategoryQID = new Guid(Data[12]);

            System.Guid? DivisionQID = null;
            if (Data[13].Length != 0)
                DivisionQID = new Guid(Data[13]);

            System.Guid? SectorQID = null;
            if (Data[14].Length != 0)
                SectorQID = new Guid(Data[14]);

            System.Guid? SectionQID = null;
            if (Data[15].Length != 0)
                SectionQID = new Guid(Data[15]);

            System.Guid? GroupQID = null;
            if (Data[16].Length != 0)
                GroupQID = new Guid(Data[16]);

            System.Guid? TemplateQID = null;
            if (Data[17].Length != 0)
                TemplateQID = new Guid(Data[17]);

            System.Guid? RepQID = null;
            if (Data[18] != null && Data[18].Length != 0)
                RepQID = new Guid(Data[18]);


            System.Guid? iAccountQID = null;
            System.String iUser = UserName;
            System.Int32? iMessage = null;
            System.String iMessageText = null;

            System.String Top = null;
            if (Data[19].Length != 0)
                Top = Data[19];

            System.String Where = null;
            if (Data[20].Length != 0)
                Where = Data[20];


            System.String Keyword = null;
            if (Data[21].Length != 0)
                Keyword = Data[21];


            System.String Order = null;
            if (Data[22].Length != 0)
                Order = Data[22];


            System.Data.DataRow iAcc;
            if (HttpContext.Current.Session["iAcc"] == null)
            {
                result = "{\"iClass\":\"Warning\", \"iAction\":\"Redirect\", \"iMessage\":\"Please select account first\"}";
                return result;
            }
            else
            {
                iAcc = (System.Data.DataRow)HttpContext.Current.Session["iAcc"];
                
            }
            iAccountQID = (Guid)iAcc["iQID"];
            #endregion

            iCore.Cnt.iCnt_Contacts Contacts = new iCore.Cnt.iCnt_Contacts(Hallmark);


            #region Contacts
            try
            {
                Where = "[RepQID] IN (SELECT [iQID] FROM [iCnt].[Reps] where [RepFlag] = 1 AND [Name] Like '%Vendor%' )";
                #region iCnt_Contacts_Sp_Qry  
                Contacts.iCnt_Contacts_Sp_Qry(

             ref iAffectedRowsNo,
             iSession,
             iLang,
             ref iProcess,
             iQID,
             BirthZoneQID,
             MaritalQID,
             ReligionQID,
             NationalityQID,
             MilitaryQID,
             BusinessQID,
             BloodGroupQID,
             JobQID,
             SecondNationalityQID,
             ZoneQID,
             ClassQID,
             CategoryQID,
             DivisionQID,
             SectorQID,
             SectionQID,
             GroupQID,
             TemplateQID,
             RepQID,
             iAccountQID,
             iUser,
             ref iMessage,
             ref iMessageText,
             Top,
             Where,
             Keyword,
             Order);
                #endregion
                if (iMessageText != null)
                    iMessageText = "Number of effected rows is " + iAffectedRowsNo.ToString();
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }


            JavaScriptSerializer Js = new JavaScriptSerializer();
            List<Dictionary<string, string>> rows = new List<Dictionary<string, string>>();
            Dictionary<string, string> row;


            foreach (System.Data.DataRow dr in Contacts.Rows)
            {
                row = new Dictionary<string, string>();

                foreach (System.Data.DataColumn dc in Contacts.Columns)
                {
                    if (!Accept(dc.ColumnName))
                        continue;
                    row.Add(dc.ColumnName, dr[dc.ColumnName].ToString());
                }

                rows.Add(row);
            }
            #endregion


            #region TotalRecordsNo
            int TotalRecordsNo = 0;

            try
            {
                #region iCnt_Contacts_Sp_Qry  
                TotalRecordsNo = Contacts.iCnt_Contacts_Fn_Count(null);
                #endregion
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }


            #endregion

            #region RecordsNo
            int RecordsNo = iAffectedRowsNo;
            #endregion

            #region ResultOfRecords
            int? ResultOfRecords = 0;
            try
            {
                #region iCnt_Contacts_Sp_Qry_Count  
                Contacts.iCnt_Contacts_Sp_Qry_Count(
                                     ref iAffectedRowsNo,
                                     iSession,
                                     iLang,
                                     ref iProcess,
                                     iQID,
                                     BirthZoneQID,
                                     MaritalQID,
                                     ReligionQID,
                                     NationalityQID,
                                     MilitaryQID,
                                     BusinessQID,
                                     BloodGroupQID,
                                     JobQID,
                                     SecondNationalityQID,
                                     ZoneQID,
                                     ClassQID,
                                     CategoryQID,
                                     DivisionQID,
                                     SectorQID,
                                     SectionQID,
                                     GroupQID,
                                     TemplateQID,
                                     RepQID,
                                     iAccountQID,
                                     iUser,
                                     ref iMessage,
                                     ref iMessageText,
                                     Where,
                                     Keyword,
                                     ref ResultOfRecords);
                #endregion
                if (iMessageText != null)
                    iMessageText = "Number of effected rows is " + iAffectedRowsNo.ToString();
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }


            #endregion


            result = "{\"iClass\":\"Success\", \"iMessage\":\"" + iMessageText + "\",\n";
            result += "\"iData\":";
            result += Js.Serialize(rows);
            result += ",\"TotalRecordsNo\":";
            result += TotalRecordsNo.ToString();
            result += ",\"RecordsNo\":";
            result += RecordsNo.ToString();
            result += ",\"ResultOfRecords\":";
            result += ResultOfRecords.ToString();

            result += "\n}";

            return result;
        }

        [WebMethod(EnableSession = true)]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string iCnt_Contacts_Sp_CustomersQry(string[] Credential, string[] Data)
        {
            string result = "";

            #region Security
            string MachineName = HttpContext.Current.Server.MachineName;
            iCore.Encryption.String.Low low = new iCore.Encryption.String.Low();

            string ClientHallmark = Credential[0];
            string ClientMachineName = Credential[1];
            string UserName = Credential[2].Trim();
            iCode.ValidateClient validateClient = new iCode.ValidateClient(ClientHallmark, ClientMachineName, UserName);

            if (!validateClient.IsValidated())
            {
                result = "{\"iClass\":\"Warning\", \"iMessage\":\"Error in application " + ClientHallmark + "\"}";
                return result;
            }


            try
            {
                if (!validateClient.IsUserValidated())
                {
                    result = "{\"iClass\":\"Danger\", \"iMessage\":\"Security " + UserName + ".\"}";
                    return result;
                }
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Warning\", \"iMessage\":\"Error in application " + e.Message + "\"}";
                return result;
            }

            try
            {
                ClientMachineName = low.Decrypt(ClientMachineName, Hallmark);
                ClientHallmark = low.Decrypt(ClientHallmark, Hallmark);
                UserName = Credential[2].Trim();
                UserName = low.Decrypt(UserName, Hallmark);

                if (UserName != HttpContext.Current.User.Identity.Name)
                {
                    result = "{\"iClass\":\"Danger\", \"iMessage\":\"Security " + UserName + ".\"}";
                    return result;
                }
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Warning\", \"iMessage\":\"Error in application " + e.Message + "\"}";
                return result;
            }
            #endregion


            languages.ReadCookies(out this.LanguageCode, out this.LanguageDirection);

            #region Paramater
            System.Int32 iAffectedRowsNo = 0;
            System.Guid? iSession = null;
            System.String iLang = this.LanguageCode;
            System.Int32? iProcess = null;

            System.Guid? iQID = null;
            if (Data[0].Length != 0)
                iQID = new Guid(Data[0]);

            System.Guid? BirthZoneQID = null;
            if (Data[1].Length != 0)
                BirthZoneQID = new Guid(Data[1]);

            System.Guid? MaritalQID = null;
            if (Data[2].Length != 0)
                MaritalQID = new Guid(Data[2]);

            System.Guid? ReligionQID = null;
            if (Data[3].Length != 0)
                ReligionQID = new Guid(Data[3]);

            System.Guid? NationalityQID = null;
            if (Data[4].Length != 0)
                NationalityQID = new Guid(Data[4]);

            System.Guid? MilitaryQID = null;
            if (Data[5].Length != 0)
                MilitaryQID = new Guid(Data[5]);

            System.Guid? BusinessQID = null;
            if (Data[6].Length != 0)
                BusinessQID = new Guid(Data[6]);

            System.Guid? BloodGroupQID = null;
            if (Data[7].Length != 0)
                BloodGroupQID = new Guid(Data[7]);

            System.Guid? JobQID = null;
            if (Data[8].Length != 0)
                JobQID = new Guid(Data[8]);

            System.Guid? SecondNationalityQID = null;
            if (Data[9].Length != 0)
                SecondNationalityQID = new Guid(Data[9]);

            System.Guid? ZoneQID = null;
            if (Data[10].Length != 0)
                ZoneQID = new Guid(Data[10]);

            System.Guid? ClassQID = null;
            if (Data[11].Length != 0)
                ClassQID = new Guid(Data[11]);

            System.Guid? CategoryQID = null;
            if (Data[12].Length != 0)
                CategoryQID = new Guid(Data[12]);

            System.Guid? DivisionQID = null;
            if (Data[13].Length != 0)
                DivisionQID = new Guid(Data[13]);

            System.Guid? SectorQID = null;
            if (Data[14].Length != 0)
                SectorQID = new Guid(Data[14]);

            System.Guid? SectionQID = null;
            if (Data[15].Length != 0)
                SectionQID = new Guid(Data[15]);

            System.Guid? GroupQID = null;
            if (Data[16].Length != 0)
                GroupQID = new Guid(Data[16]);

            System.Guid? TemplateQID = null;
            if (Data[17].Length != 0)
                TemplateQID = new Guid(Data[17]);

            System.Guid? RepQID = null;
            if (Data[18] != null && Data[18].Length != 0)
                RepQID = new Guid(Data[18]);


            System.Guid? iAccountQID = null;
            System.String iUser = UserName;
            System.Int32? iMessage = null;
            System.String iMessageText = null;

            System.String Top = null;
            if (Data[19].Length != 0)
                Top = Data[19];

            System.String Where = null;
            if (Data[20].Length != 0)
                Where = Data[20];


            System.String Keyword = null;
            if (Data[21].Length != 0)
                Keyword = Data[21];


            System.String Order = null;
            if (Data[22].Length != 0)
                Order = Data[22];


            System.Data.DataRow iAcc;
            if (HttpContext.Current.Session["iAcc"] == null)
            {
                result = "{\"iClass\":\"Warning\", \"iAction\":\"Redirect\", \"iMessage\":\"Please select account first\"}";
                return result;
            }
            else
            {
                iAcc = (System.Data.DataRow)HttpContext.Current.Session["iAcc"];
                iAccountQID = (Guid)iAcc["iQID"];
            }
            #endregion

            iCore.Cnt.iCnt_Contacts Contacts = new iCore.Cnt.iCnt_Contacts(Hallmark);


            #region Contacts
            try
            {
                if (!String.IsNullOrEmpty(Where))
                {
                    Where += "AND [RepQID] IN (SELECT [iQID] FROM [iCnt].[Reps] where [RepFlag] = 1)";
                }
                else
                {
                    Where = "[RepQID] IN (SELECT [iQID] FROM [iCnt].[Reps] where [RepFlag] = 1)";
                }

                #region iCnt_Contacts_Sp_Qry  
                Contacts.iCnt_Contacts_Sp_Qry(

             ref iAffectedRowsNo,
             iSession,
             iLang,
             ref iProcess,
             iQID,
             BirthZoneQID,
             MaritalQID,
             ReligionQID,
             NationalityQID,
             MilitaryQID,
             BusinessQID,
             BloodGroupQID,
             JobQID,
             SecondNationalityQID,
             ZoneQID,
             ClassQID,
             CategoryQID,
             DivisionQID,
             SectorQID,
             SectionQID,
             GroupQID,
             TemplateQID,
             RepQID,
             iAccountQID,
             iUser,
             ref iMessage,
             ref iMessageText,
             Top,
             Where,
             Keyword,
             Order);
                #endregion
                if (iMessageText != null)
                    iMessageText = "Number of effected rows is " + iAffectedRowsNo.ToString();
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }


            JavaScriptSerializer Js = new JavaScriptSerializer();
            List<Dictionary<string, string>> rows = new List<Dictionary<string, string>>();
            Dictionary<string, string> row;


            foreach (System.Data.DataRow dr in Contacts.Rows)
            {
                row = new Dictionary<string, string>();

                foreach (System.Data.DataColumn dc in Contacts.Columns)
                {
                    if (!Accept(dc.ColumnName))
                        continue;
                    row.Add(dc.ColumnName, dr[dc.ColumnName].ToString());
                }

                rows.Add(row);
            }
            #endregion


            #region TotalRecordsNo
            int TotalRecordsNo = 0;

            try
            {
                #region iCnt_Contacts_Sp_Qry  
                TotalRecordsNo = Contacts.iCnt_Contacts_Fn_Count(null);
                #endregion
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }


            #endregion

            #region RecordsNo
            int RecordsNo = iAffectedRowsNo;
            #endregion

            #region ResultOfRecords
            int? ResultOfRecords = 0;
            try
            {
                #region iCnt_Contacts_Sp_Qry_Count  
                Contacts.iCnt_Contacts_Sp_Qry_Count(
                                     ref iAffectedRowsNo,
                                     iSession,
                                     iLang,
                                     ref iProcess,
                                     iQID,
                                     BirthZoneQID,
                                     MaritalQID,
                                     ReligionQID,
                                     NationalityQID,
                                     MilitaryQID,
                                     BusinessQID,
                                     BloodGroupQID,
                                     JobQID,
                                     SecondNationalityQID,
                                     ZoneQID,
                                     ClassQID,
                                     CategoryQID,
                                     DivisionQID,
                                     SectorQID,
                                     SectionQID,
                                     GroupQID,
                                     TemplateQID,
                                     RepQID,
                                     iAccountQID,
                                     iUser,
                                     ref iMessage,
                                     ref iMessageText,
                                     Where,
                                     Keyword,
                                     ref ResultOfRecords);
                #endregion
                if (iMessageText != null)
                    iMessageText = "Number of effected rows is " + iAffectedRowsNo.ToString();
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }


            #endregion


            result = "{\"iClass\":\"Success\", \"iMessage\":\"" + iMessageText + "\",\n";
            result += "\"iData\":";
            result += Js.Serialize(rows);
            result += ",\"TotalRecordsNo\":";
            result += TotalRecordsNo.ToString();
            result += ",\"RecordsNo\":";
            result += RecordsNo.ToString();
            result += ",\"ResultOfRecords\":";
            result += ResultOfRecords.ToString();

            result += "\n}";

            return result;
        }

        [WebMethod(EnableSession = true)]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string iCnt_Contacts_SelectCommands_Sp_Qry(string[] Credential, string[] Data)
        {
            string result = "";

            #region Security
            string MachineName = HttpContext.Current.Server.MachineName;
            iCore.Encryption.String.Low low = new iCore.Encryption.String.Low();

            string ClientHallmark = Credential[0];
            string ClientMachineName = Credential[1];
            string UserName = Credential[2].Trim();
            iCode.ValidateClient validateClient = new iCode.ValidateClient(ClientHallmark, ClientMachineName, UserName);

            if (!validateClient.IsValidated())
            {
                result = "{\"iClass\":\"Warning\", \"iMessage\":\"Error in application " + ClientHallmark + "\"}";
                return result;
            }


            try
            {
                if (!validateClient.IsUserValidated())
                {
                    result = "{\"iClass\":\"Danger\", \"iMessage\":\"Security " + UserName + ".\"}";
                    return result;
                }
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Warning\", \"iMessage\":\"Error in application " + e.Message + "\"}";
                return result;
            }

            try
            {
                ClientMachineName = low.Decrypt(ClientMachineName, Hallmark);
                ClientHallmark = low.Decrypt(ClientHallmark, Hallmark);
                UserName = Credential[2].Trim();
                UserName = low.Decrypt(UserName, Hallmark);

                if (UserName != HttpContext.Current.User.Identity.Name)
                {
                    result = "{\"iClass\":\"Danger\", \"iMessage\":\"Security " + UserName + ".\"}";
                    return result;
                }
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Warning\", \"iMessage\":\"Error in application " + e.Message + "\"}";
                return result;
            }
            #endregion


            languages.ReadCookies(out this.LanguageCode, out this.LanguageDirection);

            #region Paramater
            System.Int32 iAffectedRowsNo = 0;
            System.Guid? iSession = null;
            System.String iLang = this.LanguageCode;
            System.Int32? iProcess = null;

            System.Guid? iQID = null;
            if (Data[0].Length != 0)
                iQID = new Guid(Data[0]);

            System.Guid? BirthZoneQID = null;
            if (Data[1].Length != 0)
                BirthZoneQID = new Guid(Data[1]);

            System.Guid? MaritalQID = null;
            if (Data[2].Length != 0)
                MaritalQID = new Guid(Data[2]);

            System.Guid? ReligionQID = null;
            if (Data[3].Length != 0)
                ReligionQID = new Guid(Data[3]);

            System.Guid? NationalityQID = null;
            if (Data[4].Length != 0)
                NationalityQID = new Guid(Data[4]);

            System.Guid? MilitaryQID = null;
            if (Data[5].Length != 0)
                MilitaryQID = new Guid(Data[5]);

            System.Guid? BusinessQID = null;
            if (Data[6].Length != 0)
                BusinessQID = new Guid(Data[6]);

            System.Guid? BloodGroupQID = null;
            if (Data[7].Length != 0)
                BloodGroupQID = new Guid(Data[7]);

            System.Guid? JobQID = null;
            if (Data[8].Length != 0)
                JobQID = new Guid(Data[8]);

            System.Guid? SecondNationalityQID = null;
            if (Data[9].Length != 0)
                SecondNationalityQID = new Guid(Data[9]);

            System.Guid? ZoneQID = null;
            if (Data[10].Length != 0)
                ZoneQID = new Guid(Data[10]);

            System.Guid? ClassQID = null;
            if (Data[11].Length != 0)
                ClassQID = new Guid(Data[11]);

            System.Guid? CategoryQID = null;
            if (Data[12].Length != 0)
                CategoryQID = new Guid(Data[12]);

            System.Guid? DivisionQID = null;
            if (Data[13].Length != 0)
                DivisionQID = new Guid(Data[13]);

            System.Guid? SectorQID = null;
            if (Data[14].Length != 0)
                SectorQID = new Guid(Data[14]);

            System.Guid? SectionQID = null;
            if (Data[15].Length != 0)
                SectionQID = new Guid(Data[15]);

            System.Guid? GroupQID = null;
            if (Data[16].Length != 0)
                GroupQID = new Guid(Data[16]);

            System.Guid? TemplateQID = null;
            if (Data[17].Length != 0)
                TemplateQID = new Guid(Data[17]);

            System.Guid? RepQID = null;
            if (Data[18] != null && Data[18].Length != 0)
                RepQID = new Guid(Data[18]);


            System.Guid? iAccountQID = null;
            System.String iUser = UserName;
            System.Int32? iMessage = null;
            System.String iMessageText = null;

            System.String Top = null;
            if (Data[19].Length != 0)
                Top = Data[19];

            System.String Where = null;
            if (Data[20].Length != 0)
                Where = Data[20];


            System.String Keyword = null;
            if (Data[21].Length != 0)
                Keyword = Data[21];


            System.String Order = null;
            if (Data[22].Length != 0)
                Order = Data[22];


            System.Data.DataRow iAcc;
            if (HttpContext.Current.Session["iAcc"] == null)
            {
                result = "{\"iClass\":\"Warning\", \"iAction\":\"Redirect\", \"iMessage\":\"Please select account first\"}";
                return result;
            }
            else
            {
                iAcc = (System.Data.DataRow)HttpContext.Current.Session["iAcc"];
                iAccountQID = (Guid)iAcc["iQID"];
            }
            #endregion

            iCore.Cnt.iCnt_Contacts Contacts = new iCore.Cnt.iCnt_Contacts(Hallmark);


            #region Contacts
            try
            {
                #region iCnt_Contacts_Sp_Qry  
                Contacts.iCnt_Contacts_Sp_Qry(

             ref iAffectedRowsNo,
             iSession,
             iLang,
             ref iProcess,
             iQID,
             BirthZoneQID,
             MaritalQID,
             ReligionQID,
             NationalityQID,
             MilitaryQID,
             BusinessQID,
             BloodGroupQID,
             JobQID,
             SecondNationalityQID,
             ZoneQID,
             ClassQID,
             CategoryQID,
             DivisionQID,
             SectorQID,
             SectionQID,
             GroupQID,
             TemplateQID,
             RepQID,
             iAccountQID,
             iUser,
             ref iMessage,
             ref iMessageText,
             Top,
             Where,
             Keyword,
             Order);
                #endregion
                if (iMessageText != null)
                    iMessageText = "Number of effected rows is " + iAffectedRowsNo.ToString();
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }


            JavaScriptSerializer Js = new JavaScriptSerializer();
            List<Dictionary<string, string>> rows = new List<Dictionary<string, string>>();
            Dictionary<string, string> row;


            foreach (System.Data.DataRow dr in Contacts.Rows)
            {
                row = new Dictionary<string, string>();

                foreach (System.Data.DataColumn dc in Contacts.Columns)
                {
                    if (!Accept(dc.ColumnName))
                        continue;
                    row.Add(dc.ColumnName, dr[dc.ColumnName].ToString());
                }

                rows.Add(row);
            }
            #endregion

            result = "{\"iClass\":\"Success\", \"iMessage\":\"" + iMessageText + "\",\n";
            result += "\"iData\":";
            result += Js.Serialize(rows);
            result += "\n}";

            return result;
        }


        [WebMethod(EnableSession = true)]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string iCnt_Contacts_Sp_Ins(string[] Credential, string[] Data)
        {
            string result = "";

            #region Security
            string MachineName = HttpContext.Current.Server.MachineName;
            iCore.Encryption.String.Low low = new iCore.Encryption.String.Low();

            string ClientHallmark = Credential[0];
            string ClientMachineName = Credential[1];
            string UserName = Credential[2].Trim();
            iCode.ValidateClient validateClient = new iCode.ValidateClient(ClientHallmark, ClientMachineName, UserName);

            if (!validateClient.IsValidated())
            {
                result = "{\"iClass\":\"Warning\", \"iMessage\":\"Error in application " + ClientHallmark + "\"}";
                return result;
            }


            try
            {
                if (!validateClient.IsUserValidated())
                {
                    result = "{\"iClass\":\"Danger\", \"iMessage\":\"Security " + UserName + ".\"}";
                    return result;
                }
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Warning\", \"iMessage\":\"Error in application " + e.Message + "\"}";
                return result;
            }

            try
            {
                ClientMachineName = low.Decrypt(ClientMachineName, Hallmark);
                ClientHallmark = low.Decrypt(ClientHallmark, Hallmark);
                UserName = Credential[2].Trim();
                UserName = low.Decrypt(UserName, Hallmark);

                if (UserName != HttpContext.Current.User.Identity.Name)
                {
                    result = "{\"iClass\":\"Danger\", \"iMessage\":\"Security " + UserName + ".\"}";
                    return result;
                }
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Warning\", \"iMessage\":\"Error in application " + e.Message + "\"}";
                return result;
            }
            #endregion


            languages.ReadCookies(out this.LanguageCode, out this.LanguageDirection);

            #region Paramater
            System.Guid? iSession = null;

            System.String iLang = this.LanguageCode;

            System.Int32? iProcess = null;


            System.Guid? iQID = null;
            if (Data[0].Length != 0)
                iQID = new Guid(Data[0]);

            System.Int32? ID = null;
            if (Data[1] != null && Data[1].Length != 0)
                ID = Convert.ToInt32(Data[1]);

            System.String iUID = null;
            if (Data[2] != null && Data[2].Length != 0)
                iUID = Data[2];

            System.String Name = null;
            if (Data[3] != null && Data[3].Length != 0)
                Name = Data[3];

            System.String FirstName = null;
            if (Data[4] != null && Data[4].Length != 0)
                FirstName = Data[4];

            System.String SecondName = null;
            if (Data[5] != null && Data[5].Length != 0)
                SecondName = Data[5];

            System.String ThirdName = null;
            if (Data[6] != null && Data[6].Length != 0)
                ThirdName = Data[6];

            System.String FourthName = null;
            if (Data[7] != null && Data[7].Length != 0)
                FourthName = Data[7];

            System.String FamilyName = null;
            if (Data[8] != null && Data[8].Length != 0)
                FamilyName = Data[8];

            System.String Title = null;
            if (Data[9] != null && Data[9].Length != 0)
                Title = Data[9];

            System.String Nickname = null;
            if (Data[10] != null && Data[10].Length != 0)
                Nickname = Data[10];

            System.DateTime? BirthDate = null;
            if (Data[11] != null && Data[11].Length != 0)
                BirthDate = Convert.ToDateTime(Data[11]);

            System.Guid? BirthZoneQID = null;
            if (Data[12] != null && Data[12].Length != 0)
                BirthZoneQID = new Guid(Data[12]);

            System.String PlaceOfBirth = null;
            if (Data[13] != null && Data[13].Length != 0)
                PlaceOfBirth = Data[13];

            System.String Gender = null;
            if (Data[14] != null && Data[14].Length != 0)
                Gender = Data[14];

            System.Guid? MaritalQID = null;
            if (Data[15] != null && Data[15].Length != 0)
                MaritalQID = new Guid(Data[15]);

            System.Int16? NumberOfDependents = null;
            if (Data[16] != null && Data[16].Length != 0)
                NumberOfDependents = Convert.ToInt16(Data[16]);

            System.Guid? ReligionQID = null;
            if (Data[17] != null && Data[17].Length != 0)
                ReligionQID = new Guid(Data[17]);

            System.Guid? NationalityQID = null;
            if (Data[18] != null && Data[18].Length != 0)
                NationalityQID = new Guid(Data[18]);

            System.Guid? MilitaryQID = null;
            if (Data[19] != null && Data[19].Length != 0)
                MilitaryQID = new Guid(Data[19]);

            System.String SocialInsuranceNo = null;
            if (Data[20] != null && Data[20].Length != 0)
                SocialInsuranceNo = Data[20];

            System.String TaxRegistrationCode = null;
            if (Data[21] != null && Data[21].Length != 0)
                TaxRegistrationCode = Data[21];

            System.String TaxSalesRegistrationCode = null;
            if (Data[22] != null && Data[22].Length != 0)
                TaxSalesRegistrationCode = Data[22];

            System.String CommercialRegisterationNO = null;
            if (Data[23] != null && Data[23].Length != 0)
                CommercialRegisterationNO = Data[23];

            System.DateTime? CommercialRegisterationDate = null;
            if (Data[24] != null && Data[24].Length != 0)
                CommercialRegisterationDate = Convert.ToDateTime(Data[24]);

            System.DateTime? EstablishedDate = null;
            if (Data[25] != null && Data[25].Length != 0)
                EstablishedDate = Convert.ToDateTime(Data[25]);

            System.String SiteURL = null;
            if (Data[26] != null && Data[26].Length != 0)
                SiteURL = Data[26];

            System.String LogoURL = null;
            if (Data[27] != null && Data[27].Length != 0)
                LogoURL = Data[27];

            System.Guid? BusinessQID = null;
            if (Data[28] != null && Data[28].Length != 0)
                BusinessQID = new Guid(Data[28]);

            System.String National = null;
            if (Data[29] != null && Data[29].Length != 0)
                National = Data[29];

            System.String Passport = null;
            if (Data[30] != null && Data[30].Length != 0)
                Passport = Data[30];

            System.String DriverLicense = null;
            if (Data[31] != null && Data[31].Length != 0)
                DriverLicense = Data[31];

            System.Guid? BloodGroupQID = null;
            if (Data[32] != null && Data[32].Length != 0)
                BloodGroupQID = new Guid(Data[32]);

            System.Guid? JobQID = null;
            if (Data[33] != null && Data[33].Length != 0)
                JobQID = new Guid(Data[33]);

            System.Guid? SecondNationalityQID = null;
            if (Data[34] != null && Data[34].Length != 0)
                SecondNationalityQID = new Guid(Data[34]);

            System.Guid? ZoneQID = null;
            if (Data[35] != null && Data[35].Length != 0)
                ZoneQID = new Guid(Data[35]);

            System.Guid? ClassQID = null;
            if (Data[36] != null && Data[36].Length != 0)
                ClassQID = new Guid(Data[36]);

            System.Guid? CategoryQID = null;
            if (Data[37] != null && Data[37].Length != 0)
                CategoryQID = new Guid(Data[37]);

            System.Guid? DivisionQID = null;
            if (Data[38] != null && Data[38].Length != 0)
                DivisionQID = new Guid(Data[38]);

            System.Guid? SectorQID = null;
            if (Data[39] != null && Data[39].Length != 0)
                SectorQID = new Guid(Data[39]);

            System.Guid? SectionQID = null;
            if (Data[40] != null && Data[40].Length != 0)
                SectionQID = new Guid(Data[40]);

            System.Guid? GroupQID = null;
            if (Data[41] != null && Data[41].Length != 0)
                GroupQID = new Guid(Data[41]);

            System.Guid? TemplateQID = null;
            if (Data[42] != null && Data[42].Length != 0)
                TemplateQID = new Guid(Data[42]);

            System.Guid? RepQID = null;
            if (Data[43] != null && Data[43].Length != 0)
                RepQID = new Guid(Data[43]);

            System.String ImageURL = null;
            if (Data[44] != null && Data[44].Length != 0)
                ImageURL = Data[44];

            System.Boolean? Active = null;
            if (Data[45] != null && Data[45].Length != 0)
                Active = Convert.ToBoolean(Data[45]);

            System.String iInUserName = null;
            if (Data[46] != null && Data[46].Length != 0)
                iInUserName = Data[46];


            System.String Notes = null;
            if (Data[47] != null && Data[47].Length != 0)
                Notes = Data[47];


            System.Guid? iAccountQID = null;

            System.String iEntry = HttpContext.Current.User.Identity.Name;

            System.DateTime? iEntryTime = DateTime.Now;

            System.String iEntrySystem = "DMS-iCnt-Contacts";

            System.Data.DataRow iAcc;
            if (HttpContext.Current.Session["iAcc"] == null)
            {
                result = "{\"iClass\":\"Warning\", \"iAction\":\"Redirect\", \"iMessage\":\"Please select account first\"}";
                return result;
            }
            else
            {
                iAcc = (System.Data.DataRow)HttpContext.Current.Session["iAcc"];
                iAccountQID = (Guid)iAcc["iQID"];
            }

            System.String iEntryDevice = HttpContext.Current.Request.ServerVariables["REMOTE_HOST"];


            System.String iUser = UserName;

            System.Int32? iMessage = null;
            System.String iMessageText = null;



            #endregion

            iCore.Cnt.iCnt_Contacts Contacts = new iCore.Cnt.iCnt_Contacts(Hallmark);


            try
            {
                #region iCnt_Contacts_Sp_Ins

                Contacts.iCnt_Contacts_Sp_Ins(
                   iSession,
                   iLang,
                   ref iProcess,
                   ref iQID,
                   ID, iUID,
                   Name, FirstName, SecondName, ThirdName, FourthName, FamilyName, Title, Nickname,
                   BirthDate, BirthZoneQID, PlaceOfBirth,
                   Gender, MaritalQID, NumberOfDependents, ReligionQID, NationalityQID, MilitaryQID,
                   SocialInsuranceNo,
                   TaxRegistrationCode,
                   TaxSalesRegistrationCode,
                   CommercialRegisterationNO,
                   CommercialRegisterationDate,
                   EstablishedDate,
                   SiteURL,
                   LogoURL,
                   BusinessQID,
                   National, Passport, DriverLicense, BloodGroupQID,
                   JobQID,
                   SecondNationalityQID,
                   ZoneQID,
                   ClassQID,
                   CategoryQID,
                   DivisionQID,
                   SectorQID,
                   SectionQID,
                   GroupQID,
                   TemplateQID,
                   RepQID,
                   ImageURL,
                   Active,
                   iInUserName,
                   Notes,
                   iAccountQID,
                   iEntry,
                   iEntryTime,
                   iEntrySystem,
                   iEntryDevice,
                   iUser,
                   ref iMessage,
                   ref iMessageText);
                #endregion
                iMessageText = "Number of effected rows is " + Contacts.Rows.Count.ToString();
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }



            result = "{\"iClass\":\"Success\", \"iMessage\":\"" + iMessageText + "\",\n";
            result += "\"iData\":";
            result += GetContacts(iQID);
            result += "\n}";

            return result;
        }


        [WebMethod(EnableSession = true)]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string iCnt_Contacts_Sp_Upd(string[] Credential, string[] Data)
        {
            string result = "";

            #region Security
            string MachineName = HttpContext.Current.Server.MachineName;
            iCore.Encryption.String.Low low = new iCore.Encryption.String.Low();

            string ClientHallmark = Credential[0];
            string ClientMachineName = Credential[1];
            string UserName = Credential[2].Trim();
            iCode.ValidateClient validateClient = new iCode.ValidateClient(ClientHallmark, ClientMachineName, UserName);

            if (!validateClient.IsValidated())
            {
                result = "{\"iClass\":\"Warning\", \"iMessage\":\"Error in application " + ClientHallmark + "\"}";
                return result;
            }


            try
            {
                if (!validateClient.IsUserValidated())
                {
                    result = "{\"iClass\":\"Danger\", \"iMessage\":\"Security " + UserName + ".\"}";
                    return result;
                }
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Warning\", \"iMessage\":\"Error in application " + e.Message + "\"}";
                return result;
            }

            try
            {
                ClientMachineName = low.Decrypt(ClientMachineName, Hallmark);
                ClientHallmark = low.Decrypt(ClientHallmark, Hallmark);
                UserName = Credential[2].Trim();
                UserName = low.Decrypt(UserName, Hallmark);

                if (UserName != HttpContext.Current.User.Identity.Name)
                {
                    result = "{\"iClass\":\"Danger\", \"iMessage\":\"Security " + UserName + ".\"}";
                    return result;
                }
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Warning\", \"iMessage\":\"Error in application " + e.Message + "\"}";
                return result;
            }
            #endregion


            languages.ReadCookies(out this.LanguageCode, out this.LanguageDirection);

            #region Paramater
            System.Guid? iSession = null;

            System.String iLang = this.LanguageCode;

            System.Int32? iProcess = null;

            System.Guid? iQID = null;
            if (Data[0].Length != 0)
                iQID = new Guid(Data[0]);

            System.Guid? iQIDOld = null;
            if (Data[1].Length != 0)
                iQIDOld = new Guid(Data[1]);

            System.Int32? ID = null;
            if (Data[2] != null && Data[2].Length != 0)
                ID = Convert.ToInt32(Data[2]);

            System.String iUID = null;
            if (Data[3] != null && Data[3].Length != 0)
                iUID = Data[3];

            System.String Name = null;
            if (Data[4] != null && Data[4].Length != 0)
                Name = Data[4];

            System.String FirstName = null;
            if (Data[5] != null && Data[5].Length != 0)
                FirstName = Data[5];

            System.String SecondName = null;
            if (Data[6] != null && Data[6].Length != 0)
                SecondName = Data[6];

            System.String ThirdName = null;
            if (Data[7] != null && Data[7].Length != 0)
                ThirdName = Data[7];

            System.String FourthName = null;
            if (Data[8] != null && Data[8].Length != 0)
                FourthName = Data[8];

            System.String FamilyName = null;
            if (Data[9] != null && Data[9].Length != 0)
                FamilyName = Data[9];

            System.String Title = null;
            if (Data[10] != null && Data[10].Length != 0)
                Title = Data[10];

            System.String Nickname = null;
            if (Data[11] != null && Data[11].Length != 0)
                Nickname = Data[11];

            System.DateTime? BirthDate = null;
            if (Data[12] != null && Data[12].Length != 0)
                BirthDate = Convert.ToDateTime(Data[12]);

            System.Guid? BirthZoneQID = null;
            if (Data[13] != null && Data[13].Length != 0)
                BirthZoneQID = new Guid(Data[13]);

            System.String PlaceOfBirth = null;
            if (Data[14] != null && Data[14].Length != 0)
                PlaceOfBirth = Data[14];

            System.String Gender = null;
            if (Data[15] != null && Data[15].Length != 0)
                Gender = Data[15];

            System.Guid? MaritalQID = null;
            if (Data[16] != null && Data[16].Length != 0)
                MaritalQID = new Guid(Data[16]);

            System.Int16? NumberOfDependents = null;
            if (Data[17] != null && Data[17].Length != 0)
                NumberOfDependents = Convert.ToInt16(Data[17]);

            System.Guid? ReligionQID = null;
            if (Data[18] != null && Data[18].Length != 0)
                ReligionQID = new Guid(Data[18]);

            System.Guid? NationalityQID = null;
            if (Data[19] != null && Data[19].Length != 0)
                NationalityQID = new Guid(Data[19]);

            System.Guid? MilitaryQID = null;
            if (Data[20] != null && Data[20].Length != 0)
                MilitaryQID = new Guid(Data[20]);

            System.String SocialInsuranceNo = null;
            if (Data[21] != null && Data[21].Length != 0)
                SocialInsuranceNo = Data[21];

            System.String TaxRegistrationCode = null;
            if (Data[22] != null && Data[22].Length != 0)
                TaxRegistrationCode = Data[22];

            System.String TaxSalesRegistrationCode = null;
            if (Data[23] != null && Data[23].Length != 0)
                TaxSalesRegistrationCode = Data[23];

            System.String CommercialRegisterationNO = null;
            if (Data[24] != null && Data[24].Length != 0)
                CommercialRegisterationNO = Data[24];

            System.DateTime? CommercialRegisterationDate = null;
            if (Data[25] != null && Data[25].Length != 0)
                CommercialRegisterationDate = Convert.ToDateTime(Data[25]);

            System.DateTime? EstablishedDate = null;
            if (Data[26] != null && Data[26].Length != 0)
                EstablishedDate = Convert.ToDateTime(Data[26]);

            System.String SiteURL = null;
            if (Data[27] != null && Data[27].Length != 0)
                SiteURL = Data[27];

            System.String LogoURL = null;
            if (Data[28] != null && Data[28].Length != 0)
                LogoURL = Data[28];

            System.Guid? BusinessQID = null;
            if (Data[29] != null && Data[29].Length != 0)
                BusinessQID = new Guid(Data[29]);

            System.String National = null;
            if (Data[30] != null && Data[30].Length != 0)
                National = Data[30];

            System.String Passport = null;
            if (Data[31] != null && Data[31].Length != 0)
                Passport = Data[31];

            System.String DriverLicense = null;
            if (Data[32] != null && Data[32].Length != 0)
                DriverLicense = Data[32];

            System.Guid? BloodGroupQID = null;
            if (Data[33] != null && Data[33].Length != 0)
                BloodGroupQID = new Guid(Data[33]);

            System.Guid? JobQID = null;
            if (Data[34] != null && Data[34].Length != 0)
                JobQID = new Guid(Data[34]);

            System.Guid? SecondNationalityQID = null;
            if (Data[35] != null && Data[35].Length != 0)
                SecondNationalityQID = new Guid(Data[35]);

            System.Guid? ZoneQID = null;
            if (Data[36] != null && Data[36].Length != 0)
                ZoneQID = new Guid(Data[36]);

            System.Guid? ClassQID = null;
            if (Data[37] != null && Data[37].Length != 0)
                ClassQID = new Guid(Data[37]);

            System.Guid? CategoryQID = null;
            if (Data[38] != null && Data[38].Length != 0)
                CategoryQID = new Guid(Data[38]);

            System.Guid? DivisionQID = null;
            if (Data[39] != null && Data[39].Length != 0)
                DivisionQID = new Guid(Data[39]);

            System.Guid? SectorQID = null;
            if (Data[40] != null && Data[40].Length != 0)
                SectorQID = new Guid(Data[40]);

            System.Guid? SectionQID = null;
            if (Data[41] != null && Data[41].Length != 0)
                SectionQID = new Guid(Data[41]);

            System.Guid? GroupQID = null;
            if (Data[42] != null && Data[42].Length != 0)
                GroupQID = new Guid(Data[42]);

            System.Guid? TemplateQID = null;
            if (Data[43] != null && Data[43].Length != 0)
                TemplateQID = new Guid(Data[43]);

            System.Guid? RepQID = null;
            if (Data[44] != null && Data[44].Length != 0)
                RepQID = new Guid(Data[44]);

            System.String ImageURL = null;
            if (Data[45] != null && Data[45].Length != 0)
                ImageURL = Data[45];

            System.Boolean? Active = null;
            if (Data[46] != null && Data[46].Length != 0)
                Active = Convert.ToBoolean(Data[46]);

            System.String iInUserName = null;
            if (Data[47] != null && Data[47].Length != 0)
                iInUserName = Data[47];


            System.String Notes = null;
            if (Data[48] != null && Data[48].Length != 0)
                Notes = Data[48];

            System.Guid? iAccountQID = null;

            System.String iModify = UserName;

            System.DateTime? iModifyTime = DateTime.Now;

            System.String iModifySystem = "DMS-iCnt-Contacts";

            System.Data.DataRow iAcc;
            if (HttpContext.Current.Session["iAcc"] == null)
            {
                result = "{\"iClass\":\"Warning\", \"iAction\":\"Redirect\", \"iMessage\":\"Please select account first\"}";
                return result;
            }
            else
            {
                iAcc = (System.Data.DataRow)HttpContext.Current.Session["iAcc"];
                iAccountQID = (Guid)iAcc["iQID"];
            }

            System.String iModifyDevice = HttpContext.Current.Request.ServerVariables["REMOTE_HOST"];


            System.String iUser = UserName;

            System.Int32? iMessage = null;
            System.String iMessageText = null;



            #endregion

            iCore.Cnt.iCnt_Contacts Contacts = new iCore.Cnt.iCnt_Contacts(Hallmark);


            try
            {
                #region iCnt_Contacts_Sp_Upd
                Contacts.iCnt_Contacts_Sp_Upd(
                   iSession,
                   iLang,
                   ref iProcess,
                   iQID,
                   iQIDOld,
                   ID,
                   iUID,
                   Name,
                   FirstName, SecondName, ThirdName, FourthName, FamilyName, Title, Nickname,
                   BirthDate, BirthZoneQID, PlaceOfBirth,
                   Gender, MaritalQID, NumberOfDependents, ReligionQID, NationalityQID, MilitaryQID,
                   SocialInsuranceNo,
                   TaxRegistrationCode,
                   TaxSalesRegistrationCode,
                   CommercialRegisterationNO,
                   CommercialRegisterationDate,
                   EstablishedDate,
                   SiteURL,
                   LogoURL,
                   BusinessQID,
                   National, Passport, DriverLicense, BloodGroupQID,
                   JobQID,
                   SecondNationalityQID,
                   ZoneQID,
                   ClassQID,
                   CategoryQID,
                   DivisionQID,
                   SectorQID,
                   SectionQID,
                   GroupQID,
                   TemplateQID,
                   RepQID,
                   ImageURL,
                   Active,
                   iInUserName,
                   Notes,
                   iAccountQID,
                   iModify,
                   iModifyTime,
                   iModifySystem,
                   iModifyDevice,
                   iUser,
                   ref iMessage,
                   ref iMessageText);
                #endregion
                iMessageText = "Number of effected rows is " + Contacts.Rows.Count.ToString();
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }


            JavaScriptSerializer Js = new JavaScriptSerializer();
            List<Dictionary<string, string>> rows = new List<Dictionary<string, string>>();
            Dictionary<string, string> row;


            foreach (System.Data.DataRow dr in Contacts.Rows)
            {
                row = new Dictionary<string, string>();

                foreach (System.Data.DataColumn dc in Contacts.Columns)
                {
                    if (!Accept(dc.ColumnName))
                        continue;
                    row.Add(dc.ColumnName, dr[dc.ColumnName].ToString());
                }

                rows.Add(row);
            }



            result = "{\"iClass\":\"Success\", \"iMessage\":\"" + iMessageText + "\",\n";
            result += "\"iData\":";
            result += GetContacts(iQID);
            result += "\n}";

            return result;
        }


        [WebMethod(EnableSession = true)]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string iCnt_Contacts_Sp_Del(string[] Credential, string[] Data)
        {
            string result = "";

            #region Security
            string MachineName = HttpContext.Current.Server.MachineName;
            iCore.Encryption.String.Low low = new iCore.Encryption.String.Low();

            string ClientHallmark = Credential[0];
            string ClientMachineName = Credential[1];
            string UserName = Credential[2].Trim();
            iCode.ValidateClient validateClient = new iCode.ValidateClient(ClientHallmark, ClientMachineName, UserName);

            if (!validateClient.IsValidated())
            {
                result = "{\"iClass\":\"Warning\", \"iMessage\":\"Error in application " + ClientHallmark + "\"}";
                return result;
            }


            try
            {
                if (!validateClient.IsUserValidated())
                {
                    result = "{\"iClass\":\"Danger\", \"iMessage\":\"Security " + UserName + ".\"}";
                    return result;
                }
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Warning\", \"iMessage\":\"Error in application " + e.Message + "\"}";
                return result;
            }

            try
            {
                ClientMachineName = low.Decrypt(ClientMachineName, Hallmark);
                ClientHallmark = low.Decrypt(ClientHallmark, Hallmark);
                UserName = Credential[2].Trim();
                UserName = low.Decrypt(UserName, Hallmark);

                if (UserName != HttpContext.Current.User.Identity.Name)
                {
                    result = "{\"iClass\":\"Danger\", \"iMessage\":\"Security " + UserName + ".\"}";
                    return result;
                }
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Warning\", \"iMessage\":\"Error in application " + e.Message + "\"}";
                return result;
            }
            #endregion


            languages.ReadCookies(out this.LanguageCode, out this.LanguageDirection);

            #region Paramater
            System.Guid? iSession = null;

            System.String iLang = this.LanguageCode;

            System.Int32? iProcess = null;


            System.Guid? iQID = null;
            if (Data[0].Length != 0)
                iQID = new Guid(Data[0]);

            System.String iUser = null;
            System.Int32? iMessage = null;
            System.String iMessageText = null;

            System.Boolean? iDeleteRelatedData = null;
            if (Data[1].Length != 0)
                iDeleteRelatedData = Convert.ToBoolean(Data[1]);

            System.Int32? iReference = null;
            if (Data[2].Length != 0)
                iReference = Convert.ToInt32(Data[2]);

            System.Data.DataRow iAcc;

            if (HttpContext.Current.Session["iAcc"] == null)
            {
                result = "{\"iClass\":\"Warning\", \"iAction\":\"Redirect\", \"iMessage\":\"Please select account first\"}";
                return result;
            }
            else
            {
                iAcc = (System.Data.DataRow)HttpContext.Current.Session["iAcc"];
            }
            //iAccountQID = (Guid)iAcc["iQID"];
            #endregion

            iCore.Cnt.iCnt_Contacts Contacts = new iCore.Cnt.iCnt_Contacts(Hallmark);


            try
            {
                Contacts.iCnt_Contacts_Sp_Del(
                                 iSession,
                                 iLang,
                                 ref iProcess,
                                 iQID,
                                 iUser,
                                 ref iMessage,
                                 ref iMessageText,
                                 iDeleteRelatedData,
                                 iReference);
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }

            iCore.Sys.iSys_TableLocalizations TableLocalizations = new iCore.Sys.iSys_TableLocalizations(Hallmark);

            TableLocalizations.iSys_TableLocalizations_Sp_Delete(iSession, null, ref iProcess, null, "[iCnt].[Contacts]", iQID, null, null, null, null,
                                                                              null, ref iMessage, ref iMessageText);




            result = "{\"iClass\":\"Success\", \"iMessage\":\"" + iMessageText + "\"}";

            return result;

        }



        string GetContacts(System.Guid? iQID)
        {
            string result = "";

            languages.ReadCookies(out this.LanguageCode, out this.LanguageDirection);

            #region Paramater
            System.Int32 iAffectedRowsNo = 0;
            System.Guid? iSession = null;
            System.String iLang = null;
            System.Int32? iProcess = null;
            //System.Guid? iQID = null;
            System.Guid? BirthZoneQID = null;
            System.Guid? MaritalQID = null;
            System.Guid? ReligionQID = null;
            System.Guid? NationalityQID = null;
            System.Guid? MilitaryQID = null;
            System.Guid? BusinessQID = null;
            System.Guid? BloodGroupQID = null;
            System.Guid? JobQID = null;
            System.Guid? SecondNationalityQID = null;
            System.Guid? ZoneQID = null;
            System.Guid? ClassQID = null;
            System.Guid? CategoryQID = null;
            System.Guid? DivisionQID = null;
            System.Guid? SectorQID = null;
            System.Guid? SectionQID = null;
            System.Guid? GroupQID = null;
            System.Guid? TemplateQID = null;
            System.Guid? RepQID = null;
            System.Guid? iAccountQID = null;
            System.String iUser = null;
            System.Int32? iMessage = null;
            System.String iMessageText = null;
            System.String Top = "Top 1";
            System.String Where = null;
            System.String Keyword = null;
            System.String Order = null;
            System.Data.DataRow iAcc;
            iAcc = (System.Data.DataRow)HttpContext.Current.Session["iAcc"];
            iAccountQID = (Guid)iAcc["iQID"];
            #endregion

            iCore.Cnt.iCnt_Contacts Contacts = new iCore.Cnt.iCnt_Contacts(Hallmark);
            #region GetContacts
            Contacts.iCnt_Contacts_Sp_Qry(
                ref iAffectedRowsNo,
             iSession,
             iLang,
            ref iProcess,
             iQID,
             BirthZoneQID,
             MaritalQID,
             ReligionQID,
             NationalityQID,
             MilitaryQID,
             BusinessQID,
             BloodGroupQID,
             JobQID,
             SecondNationalityQID,
             ZoneQID,
             ClassQID,
             CategoryQID,
             DivisionQID,
             SectorQID,
             SectionQID,
             GroupQID,
             TemplateQID,
             RepQID,
             iAccountQID,
             iUser,
            ref iMessage,
            ref iMessageText,
             Top,
             Where,
             Keyword,
             Order);
            #endregion
            JavaScriptSerializer Js = new JavaScriptSerializer();
            List<Dictionary<string, string>> rows = new List<Dictionary<string, string>>();
            Dictionary<string, string> row;

            foreach (System.Data.DataRow dr in Contacts.Rows)
            {
                row = new Dictionary<string, string>();
                byte Dec = 0;

                foreach (System.Data.DataColumn dc in Contacts.Columns)
                {
                    if (!Accept(dc.ColumnName))
                        continue;
                    //row.Add(dc.ColumnName, dr[dc.ColumnName].ToString());

                    object data = dr[dc.ColumnName];
                    string datastring = "";
                    if (dc.ColumnName == "Decimal")
                        Dec = System.Convert.ToByte(data);

                    if (dc.ColumnName == "DateTime" || dc.ColumnName.Contains("BirthDate"))
                    {
                        iCode.FormatDataType formatDataType = new iCode.FormatDataType(dc);
                        datastring = formatDataType.GetDateTimeValue(data);
                    }
                    else
                        datastring = data.ToString();


                    row.Add(dc.ColumnName, datastring);
                }

                rows.Add(row);
            }
            //foreach (System.Data.DataRow dr in Contacts.Rows)
            //{
            //    row = new Dictionary<string, string>();

            //    foreach (System.Data.DataColumn dc in Contacts.Columns)
            //    {
            //        row.Add(dc.ColumnName, dr[dc.ColumnName].ToString());
            //    }

            //    rows.Add(row);
            //}
            result += Js.Serialize(rows);
            return result;
        }
        /*
        bool Accept(string name)
        {
            bool result = false;
            switch (name)
            {
                case "iQID": result = true; break;
                case "ID": result = true; break;
                case "iUID": result = true; break;
                case "Name": result = true; break;
                case "FirstName": result = true; break;
                case "SecondName": result = true; break;
                case "ThirdName": result = true; break;
                case "FourthName": result = true; break;
                case "FamilyName": result = true; break;
                case "Title": result = true; break;
                case "FullName": result = true; break;
                case "Nickname": result = true; break;
                case "BirthDate": result = true; break;
                case "BirthZoneQID": result = true; break;
                case "PlaceOfBirth": result = true; break;
                case "Gender": result = true; break;
                case "MaritalQID": result = true; break;
                case "NumberOfDependents": result = true; break;
                case "ReligionQID": result = true; break;
                case "NationalityQID": result = true; break;
                case "MilitaryQID": result = true; break;
                case "SocialInsuranceNo": result = true; break;
                case "TaxRegistrationCode": result = true; break;
                case "TaxSalesRegistrationCode": result = true; break;
                case "CommercialRegisterationNO": result = true; break;
                case "CommercialRegisterationDate": result = true; break;
                case "EstablishedDate": result = true; break;
                case "SiteURL": result = true; break;
                case "LogoURL": result = true; break;
                case "BusinessQID": result = true; break;
                case "National": result = true; break;
                case "Passport": result = true; break;
                case "DriverLicense": result = true; break;
                case "BloodGroupQID": result = true; break;
                case "JobQID": result = true; break;
                case "SecondNationalityQID": result = true; break;
                case "ZoneQID": result = true; break;
                case "ClassQID": result = true; break;
                case "CategoryQID": result = true; break;
                case "DivisionQID": result = true; break;
                case "SectorQID": result = true; break;
                case "SectionQID": result = true; break;
                case "GroupQID": result = true; break;
                case "TemplateQID": result = true; break;
                case "RepQID": result = true; break;
                case "ImageURL": result = true; break;
                case "Active": result = true; break;
                case "UserName": result = true; break;
                case "Notes": result = true; break;
                case "iAccountQID": result = true; break;
                case "iEntry": result = true; break;
                case "iEntryTime": result = true; break;
                case "iEntrySystem": result = true; break;
                case "iEntryDevice": result = true; break;
                case "iModify": result = true; break;
                case "iModifyTime": result = true; break;
                case "iModifySystem": result = true; break;
                case "iModifyDevice": result = true; break;
                case "iLangiUID": result = true; break;
                case "iLangName": result = true; break;
                case "iLangFirstName": result = true; break;
                case "iLangSecondName": result = true; break;
                case "iLangThirdName": result = true; break;
                case "iLangFourthName": result = true; break;
                case "iLangFamilyName": result = true; break;
                case "iLangTitle": result = true; break;
                case "iLangFullName": result = true; break;
                case "iLangNickname": result = true; break;
                case "iLangPlaceOfBirth": result = true; break;
                case "iLangGender": result = true; break;
                case "iLangSocialInsuranceNo": result = true; break;
                case "iLangTaxRegistrationCode": result = true; break;
                case "iLangTaxSalesRegistrationCode": result = true; break;
                case "iLangCommercialRegisterationNO": result = true; break;
                case "iLangSiteURL": result = true; break;
                case "iLangLogoURL": result = true; break;
                case "iLangNational": result = true; break;
                case "iLangPassport": result = true; break;
                case "iLangDriverLicense": result = true; break;
                case "iLangImageURL": result = true; break;
                case "iLangUserName": result = true; break;
                case "iLangNotes": result = true; break;
                case "MilitaryQID_Name": result = true; break;
                case "iLangMilitaryQID_Name": result = true; break;
                case "NationalityQID_Name": result = true; break;
                case "iLangNationalityQID_Name": result = true; break;
                case "ReligionQID_Name": result = true; break;
                case "iLangReligionQID_Name": result = true; break;
                case "MaritalQID_Name": result = true; break;
                case "iLangMaritalQID_Name": result = true; break;
                case "BirthZoneQID_Name": result = true; break;
                case "iLangBirthZoneQID_Name": result = true; break;
                case "iAccountQID_Name": result = true; break;
                case "iLangiAccountQID_Name": result = true; break;
                case "RepQID_Name": result = true; break;
                case "iLangRepQID_Name": result = true; break;
                case "TemplateQID_Name": result = true; break;
                case "iLangTemplateQID_Name": result = true; break;
                case "GroupQID_Name": result = true; break;
                case "iLangGroupQID_Name": result = true; break;
                case "SectionQID_Name": result = true; break;
                case "iLangSectionQID_Name": result = true; break;
                case "SectorQID_Name": result = true; break;
                case "iLangSectorQID_Name": result = true; break;
                case "DivisionQID_Name": result = true; break;
                case "iLangDivisionQID_Name": result = true; break;
                case "CategoryQID_CategoryName": result = true; break;
                case "iLangCategoryQID_CategoryName": result = true; break;
                case "ClassQID_ClassName": result = true; break;
                case "iLangClassQID_ClassName": result = true; break;
                case "ZoneQID_Name": result = true; break;
                case "iLangZoneQID_Name": result = true; break;
                case "SecondNationalityQID_Name": result = true; break;
                case "iLangSecondNationalityQID_Name": result = true; break;
                case "JobQID_Name": result = true; break;
                case "iLangJobQID_Name": result = true; break;
                case "BloodGroupQID_Name": result = true; break;
                case "iLangBloodGroupQID_Name": result = true; break;
                case "BusinessQID_Name": result = true; break;
                case "iLangBusinessQID_Name": result = true; break;
                default: result = false; break;
            }
            return result;
        }
        */

        bool Accept_SelectCommend(string name)
        {
            bool result = false;
            switch (name)
            {
                case "iQID": result = true; break;
                case "ID": result = true; break;
                case "iUID": result = true; break;
                case "Name": result = true; break;

                default: result = false; break;
            }
            return result;
        }


        bool Accept(string name)
        {
            bool result = false;
            switch (name)
            {
                case "iQID": result = true; break;
                case "ID": result = true; break;
                case "iUID": result = true; break;
                case "Name": result = true; break;
                case "FirstName": result = true; break;
                case "SecondName": result = true; break;
                case "ThirdName": result = true; break;
                case "FourthName": result = true; break;
                case "FamilyName": result = true; break;
                case "Title": result = true; break;
                case "FullName": result = true; break;
                case "Nickname": result = true; break;
                case "BirthDate": result = true; break;
                case "BirthZoneQID": result = true; break;
                case "PlaceOfBirth": result = true; break;
                case "Gender": result = true; break;
                case "MaritalQID": result = true; break;
                case "NumberOfDependents": result = true; break;
                case "ReligionQID": result = true; break;
                case "NationalityQID": result = true; break;
                case "MilitaryQID": result = true; break;
                case "SocialInsuranceNo": result = true; break;
                case "TaxRegistrationCode": result = true; break;
                case "TaxSalesRegistrationCode": result = true; break;
                case "CommercialRegisterationNO": result = true; break;
                case "CommercialRegisterationDate": result = true; break;
                case "EstablishedDate": result = true; break;
                case "SiteURL": result = true; break;
                case "LogoURL": result = true; break;
                case "BusinessQID": result = true; break;
                case "National": result = true; break;
                case "Passport": result = true; break;
                case "DriverLicense": result = true; break;
                case "BloodGroupQID": result = true; break;
                case "JobQID": result = true; break;
                case "SecondNationalityQID": result = true; break;
                case "ZoneQID": result = true; break;
                case "ClassQID": result = true; break;
                case "CategoryQID": result = true; break;
                case "DivisionQID": result = true; break;
                case "SectorQID": result = true; break;
                case "SectionQID": result = true; break;
                case "GroupQID": result = true; break;
                case "TemplateQID": result = true; break;
                case "RepQID": result = true; break;
                case "ImageURL": result = true; break;
                case "Active": result = true; break;
                case "UserName": result = true; break;
                case "Notes": result = true; break;
                case "iAccountQID": result = true; break;
                case "MilitaryQID_Name": result = true; break;
                case "MaritalQID_Name": result = true; break;
                case "ReligionQID_Name": result = true; break;
                case "BusinessQID_Name": result = true; break;
                case "BloodGroupQID_Name": result = true; break;
                case "JobQID_Name": result = true; break;
                case "ClassQID_Name": result = true; break;
                case "CategoryQID_CategoryName": result = true; break;
                case "DivisionQID_Name": result = true; break;
                case "SectorQID_Name": result = true; break;
                case "SectionQID_Name": result = true; break;
                case "GroupQID_Name": result = true; break;
                case "TemplateQID_Name": result = true; break;
                case "RepQID_Name": result = true; break;
                case "BirthZoneQID_Name": result = true; break;
                case "ZoneQID_Name": result = true; break;
                case "NationalityQID_Name": result = true; break;
                case "SecondNationalityQID_Name": result = true; break;
                case "iEntry": result = true; break;
                case "iEntryTime": result = true; break;
                case "iEntrySystem": result = true; break;
                case "iEntryDevice": result = true; break;
                case "iModify": result = true; break;
                case "iModifyTime": result = true; break;
                case "iModifySystem": result = true; break;
                case "iModifyDevice": result = true; break;
                default: result = false; break;
            }
            return result;
        }
        bool AcceptReps(string name)
        {
            bool result = false;
            switch (name)
            {
                case "iQID": result = true; break;
                case "iUID": result = true; break;
                case "Name": result = true; break;
                case "RepFlag": result = true; break;
                case "iAccountQID": result = true; break;
                case "iEntry": result = true; break;
                case "iEntryTime": result = true; break;
                case "iEntrySystem": result = true; break;
                case "iEntryDevice": result = true; break;
                case "iModify": result = true; break;
                case "iModifyTime": result = true; break;
                case "iModifySystem": result = true; break;
                case "iModifyDevice": result = true; break;
                default: result = false; break;
            }
            return result;
        }

        bool AcceptLocalizations(string name)
        {
            bool result = false;
            switch (name)
            {
                //case "iQID": result = true; break;
                //case "LanguageCultureQID": result = true; break;
                //case "ObjectID": result = false; break;
                //case "Key1St": result = true; break;
                //case "Key2Nd": result = true; break;
                //case "Key3Rd": result = true; break;
                //case "Key4Th": result = true; break;
                //case "KeyOther": result = true; break;
                case "ColumnName": result = true; break;
                case "DataText": result = true; break;
                //case "LanguageCultureQID_Name": result = true; break;
                case "LanguageCultureQID_iUID": result = true; break;
                //case "iAccountQID_Name": result = true; break;
                default: result = false; break;
            }
            return result;
        }

    }
}
