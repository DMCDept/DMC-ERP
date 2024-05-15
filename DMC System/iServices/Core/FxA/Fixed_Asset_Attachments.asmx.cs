using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.Security;
using System.Web.Script.Services;
using System.Web.Services;
using System.ServiceModel.Web;
using System.Web.Script.Serialization;
using iCore.FxA;
using System.ComponentModel.Design;
using System.Net.NetworkInformation;
using System.Security.Cryptography;
using System.Net.Mail;

namespace DMC_System.iServices.Core.FxA
{
    /// <summary>
    /// Summary description for Fixed_Asset_Attachments
    /// </summary>
    [WebService(Namespace = "http://dmc-eg.org/")]
    [WebServiceBinding(ConformsTo = WsiProfiles.BasicProfile1_1)]
    [System.ComponentModel.ToolboxItem(false)]
    // To allow this Web Service to be called from script, using ASP.NET AJAX, uncomment the following line. 
    [System.Web.Script.Services.ScriptService]
    public class Fixed_Asset_Attachments : System.Web.Services.WebService
    {
        string LanguageCode = "en-us";
        string LanguageDirection = "ltr";
        string Hallmark = DMC_System.Properties.Settings.Default.Hallmark;
        iCore.Settings.Languages languages;

        public Fixed_Asset_Attachments()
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
           
            System.Guid? FAQID = null;
            if (Data[0].Length != 0)
                FAQID = new Guid(Data[0]);

            System.Int32? SID = null;
            if (Data[1].Length != 0)
                SID  = Convert.ToInt32(Data[1]);

            System.Guid? iAccountQID = null;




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

            iCore.FxA.iFxA_Fixed_Asset_Attachments Fixed_Asset_Attachments = new iCore.FxA.iFxA_Fixed_Asset_Attachments(Hallmark);

            string iMessageText = "";
            System.Data.DataTable dataTable = null;

            try
            {
                #region GetOrigin
                dataTable = Fixed_Asset_Attachments.GetOrigin(
                     FAQID,
                     SID,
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
            System.Guid? FAQID = null;
            if (Data[0].Length != 0)
                FAQID = new Guid(Data[0]);

            System.Int32? SID = null;
            if (Data[1].Length != 0)
                SID = Convert.ToInt32(Data[1]);

            System.Guid? iAccountQID = null;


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

            iCore.FxA.iFxA_Fixed_Asset_Attachments Fixed_Asset_Attachments = new iCore.FxA.iFxA_Fixed_Asset_Attachments(Hallmark);

            string iMessageText = "";

            try
            {
                #region GetView
                Fixed_Asset_Attachments.GetView(
                     FAQID,
                     SID,
                     iAccountQID);


                #endregion
                iMessageText = "Number of effected rows is " + Fixed_Asset_Attachments.Rows.Count.ToString();
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }


            JavaScriptSerializer Js = new JavaScriptSerializer();
            List<Dictionary<string, string>> rows = new List<Dictionary<string, string>>();
            Dictionary<string, string> row;


            foreach (System.Data.DataRow dr in Fixed_Asset_Attachments.Rows)
            {
                row = new Dictionary<string, string>();

                foreach (System.Data.DataColumn dc in Fixed_Asset_Attachments.Columns)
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
        public string iFxA_Fixed_Asset_Attachments_Sp_Qry(string[] Credential, string[] Data)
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

            System.Guid? FAQID = null;
            if (Data[0].Length != 0)
                FAQID = new Guid(Data[0]);

            System.Int32? SID = null;
            if (Data[1].Length != 0)
                SID = Convert.ToInt32(Data[1]);

            System.Guid? iAccountQID = null;


            System.String iUser = UserName;

            System.Int32? iMessage = null;
            System.String iMessageText = null;

            System.String Top = null;
            if (Data[21].Length != 0)
                Top = Data[21];

            System.String Where = null;
            if (Data[22].Length != 0)
                Where = Data[22];


            System.String Keyword = null;
            if (Data[23].Length != 0)
                Keyword = Data[23];


            System.String Order = null;
            if (Data[24].Length != 0)
                Order = Data[24];

            #endregion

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


            iCore.FxA.iFxA_Fixed_Asset_Attachments Fixed_Asset_Attachments = new iCore.FxA.iFxA_Fixed_Asset_Attachments(Hallmark);


            #region Fixed_Asset_Attachments
            try
            {
                #region iFxA_Fixed_Asset_Attachments_Sp_Qry  
                Fixed_Asset_Attachments.iFxA_Fixed_Asset_Attachments_Sp_Qry(

                     ref iAffectedRowsNo,
                     iSession,
                     iLang,
                     ref iProcess,
                     FAQID,
                     SID,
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
            Js.MaxJsonLength = Int32.MaxValue;
            List<Dictionary<string, string>> rows = new List<Dictionary<string, string>>();
            Dictionary<string, string> row;


            foreach (System.Data.DataRow dr in Fixed_Asset_Attachments.Rows)
            {
                row = new Dictionary<string, string>();
                byte Dec = 0;

                foreach (System.Data.DataColumn dc in Fixed_Asset_Attachments.Columns)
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
                #region iFxA_Fixed_Asset_Attachments_Sp_Qry  
                TotalRecordsNo = Fixed_Asset_Attachments.iFxA_Fixed_Asset_Attachments_Fn_Count(null,null);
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
                #region iFxA_Fixed_Asset_Attachments_Sp_Qry_Count  
                Fixed_Asset_Attachments.iFxA_Fixed_Asset_Attachments_Sp_Qry_Count(
                                     ref iAffectedRowsNo,
                                     iSession,
                                     iLang,
                                     ref iProcess,
                                     FAQID,
                                     SID,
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
            if (FAQID != null)
            {

                iCore.Sys.iSys_TableLocalizations TableLocalizations = new iCore.Sys.iSys_TableLocalizations(Hallmark);

                TableLocalizations.iSys_TableLocalizations_Sp_Query(iSession, null, ref iProcess, null, "[iStu].[Fixed_Asset_Attachments]", FAQID, null, null, null, null,
                                                                              null, null, null, ref iMessage, ref iMessageText, null, null, null, null, null);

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

            if (FAQID == null)
            {
                result += ",\"iDataLang\":";
                result += Js.Serialize(langsrows);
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
        public string iFxA_Fixed_Asset_Attachments_Sp_Ins(string[] Credential, string[] Data)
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


            System.Guid? FAQID = null;
            if (Data[0].Length != 0)
                FAQID = new Guid(Data[0]);

            System.Int32? SID = null;
            if (Data[1] != null && Data[1].Length != 0)
                SID = Convert.ToInt32(Data[1]);

            System.String Attachment = null;
            if (Data[2] != null && Data[2].Length != 0)
                Attachment = Data[2];

            System.String Description = null;
            if (Data[3] != null && Data[3].Length != 0)
                Description = Data[3];



            System.Guid? iAccountQID = null;

            System.String iEntry = HttpContext.Current.User.Identity.Name;

            System.DateTime? iEntryTime = DateTime.Now;

            System.String iEntrySystem = "DMS-FxA-Fixed_Asset_Attachments";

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

            iCore.FxA.iFxA_Fixed_Asset_Attachments Fixed_Asset_Attachments = new iCore.FxA.iFxA_Fixed_Asset_Attachments(Hallmark);


            try
            {
                #region iFxA_Fixed_Asset_Attachments_Sp_Ins

                Fixed_Asset_Attachments.iFxA_Fixed_Asset_Attachments_Sp_Ins(
             iSession,
             iLang,
             ref iProcess,
             FAQID,
             SID,
             Attachment,
             Description,
             iAccountQID,
             iEntry,
             iEntryTime,
             iEntrySystem,
             iEntryDevice,
             iUser,
             ref iMessage,
             ref iMessageText);
                #endregion
                // iMessageText = "Number of effected rows is " + Fixed_Asset_Attachments.Rows.Count.ToString();
            }

            catch (Exception e)
            {

                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }





            result = "{\"iClass\":\"Success\", \"iMessage\":\"" + iMessageText + "\",\n";
            result += "\"iData\":";
            result += GetFixed_Asset_Attachments(FAQID);
            result += "\n}";

            return result;
        }


        [WebMethod(EnableSession = true)]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string iFxA_Fixed_Asset_Attachments_Sp_Upd(string[] Credential, string[] Data)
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

            System.Guid? FAQID = null;
            if (Data[0].Length != 0)
                FAQID = new Guid(Data[0]);

            System.Guid? FAQIDOld = null;
            if (Data[1].Length != 0)
                FAQIDOld = new Guid(Data[1]);


            System.Int32? SID = null;
            if (Data[2] != null && Data[2].Length != 0)
                SID = Convert.ToInt32(Data[2]);

            System.Int32? SIDOld = null;
            if (Data[3] != null && Data[3].Length != 0)
                SIDOld = Convert.ToInt32(Data[3]);


            System.String Attachment = null;
            if (Data[4] != null && Data[4].Length != 0)
                Attachment = Data[4];

            System.String Description = null;
            if (Data[5] != null && Data[5].Length != 0)
                Description = Data[5];


            System.Guid? iAccountQID = null;

            System.String iModify = UserName;

            System.DateTime? iModifyTime = DateTime.Now;

            System.String iModifySystem = "DMS-FxA-Fixed_Asset_Attachments";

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

            iCore.FxA.iFxA_Fixed_Asset_Attachments Fixed_Asset_Attachments = new iCore.FxA.iFxA_Fixed_Asset_Attachments(Hallmark);


            try
            {
                #region iFxA_Fixed_Asset_Attachments_Sp_Upd
                Fixed_Asset_Attachments.iFxA_Fixed_Asset_Attachments_Sp_Upd(
                iSession,
                iLang,
                ref iProcess,
                FAQID,
                FAQIDOld,
                SID,
                SIDOld,
                Attachment,
                Description,
                iAccountQID,
                iModify,
                iModifyTime,
                iModifySystem,
                iModifyDevice,
                iUser,
                ref iMessage,
                ref iMessageText);
                #endregion
                iMessageText = "Number of effected rows is " + Fixed_Asset_Attachments.Rows.Count.ToString();
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }


            JavaScriptSerializer Js = new JavaScriptSerializer();
            List<Dictionary<string, string>> rows = new List<Dictionary<string, string>>();
            Dictionary<string, string> row;


            foreach (System.Data.DataRow dr in Fixed_Asset_Attachments.Rows)
            {
                row = new Dictionary<string, string>();

                foreach (System.Data.DataColumn dc in Fixed_Asset_Attachments.Columns)
                {
                    if (!Accept(dc.ColumnName))
                        continue;
                    row.Add(dc.ColumnName, dr[dc.ColumnName].ToString());
                }

                rows.Add(row);
            }



            result = "{\"iClass\":\"Success\", \"iMessage\":\"" + iMessageText + "\",\n";
            result += "\"iData\":";
            result += GetFixed_Asset_Attachments(FAQID);
            result += "\n}";

            return result;
        }


        [WebMethod(EnableSession = true)]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string iFxA_Fixed_Asset_Attachments_Sp_Del(string[] Credential, string[] Data)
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


            System.Guid? FAQID = null;
            if (Data[0].Length != 0)
                FAQID = new Guid(Data[0]);


            System.Int32? SID = null;
            if (Data[1] != null && Data[1].Length != 0)
                SID = Convert.ToInt32(Data[1]);

            System.String iUser = null;
            System.Int32? iMessage = null;
            System.String iMessageText = null;

            System.Boolean? iDeleteRelatedData = null;


            System.Int32? iReference = null;

            //System.Data.DataRow iAcc;

            //if (HttpContext.Current.Session["iAcc"] == null)
            //{
            //    result = "{\"iClass\":\"Warning\", \"iAction\":\"Redirect\", \"iMessage\":\"Please select account first\"}";
            //    return result;
            //}
            //else
            //{
            //    iAcc = (System.Data.DataRow)HttpContext.Current.Session["iAcc"];
            //}
            //iAccountQID = (Guid)iAcc["iQID"];
            #endregion

            iCore.FxA.iFxA_Fixed_Asset_Attachments Fixed_Asset_Attachments = new iCore.FxA.iFxA_Fixed_Asset_Attachments(Hallmark);


            try
            {
                Fixed_Asset_Attachments.iFxA_Fixed_Asset_Attachments_Sp_Del(
                                 iSession,
                                 iLang,
                                 ref iProcess,
                                 FAQID,
                                 SID,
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

            //iCore.Sys.iSys_TableLocalizations TableLocalizations = new iCore.Sys.iSys_TableLocalizations(Hallmark);

            //TableLocalizations.iSys_TableLocalizations_Sp_Delete(iSession, null, ref iProcess, null, "[iStu].[Fixed_Asset_Attachments]", iQID, null, null, null, null,
            //                                                                  null, ref iMessage, ref iMessageText);




            result = "{\"iClass\":\"Success\", \"iMessage\":\"" + iMessageText + "\"}";

            return result;

        }



        string GetFixed_Asset_Attachments(System.Guid? FAQID)
        {
            string result = "";

            languages.ReadCookies(out this.LanguageCode, out this.LanguageDirection);

            #region Paramater
            System.Int32 iAffectedRowsNo = 0;
            System.Guid? iSession = null;
            System.String iLang = null;
            System.Int32? iProcess = null;
            //System.Guid? iQID = null;
            System.Int32? sid = null;
            System.Guid? iAccountQID = null;
            System.String iUser = null;
            System.Int32? iMessage = null;
            System.String iMessageText = null;
            System.String Top = "Top 1";
            System.String Where = null;
            System.String Keyword = null;
            System.String Order = null;
            //System.Data.DataRow iAcc;
            //iAcc = (System.Data.DataRow)HttpContext.Current.Session["iAcc"];
            //iAccountQID = (Guid)iAcc["iQID"];
            #endregion

            iCore.FxA.iFxA_Fixed_Asset_Attachments Fixed_Asset_Attachments = new iCore.FxA.iFxA_Fixed_Asset_Attachments(Hallmark);
            #region GetFixed_Asset_Attachments
            Fixed_Asset_Attachments.iFxA_Fixed_Asset_Attachments_Sp_Qry(
                ref iAffectedRowsNo,
                     iSession,
                     iLang,
                     ref iProcess,
                     FAQID,
                     sid,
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

            foreach (System.Data.DataRow dr in Fixed_Asset_Attachments.Rows)
            {
                row = new Dictionary<string, string>();
                byte Dec = 0;

                foreach (System.Data.DataColumn dc in Fixed_Asset_Attachments.Columns)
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

        [WebMethod]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public void UploadAttachment()
        {
            int v = HttpContext.Current.Request.Form.Keys.Count;
            string[] Value = new string[v];

            for (int V = 0; V < v; V++)
            {
                Value[V] = HttpContext.Current.Request.Form[V];
            }

            #region Security
            string MachineName = HttpContext.Current.Server.MachineName;

            iCore.Encryption.String.Low low = new iCore.Encryption.String.Low();

            string ClientHallmark = Value[0];
            string ClientMachineName = Value[1];
            string UserName = Value[2].Trim();
            iCode.ValidateClient validateClient = new iCode.ValidateClient(ClientHallmark, ClientMachineName, UserName);

            if (!validateClient.IsValidated())
            {
                //result = "{\"iClass\":\"Warning\", \"iMessage\":\"Error in application " + ClientHallmark + "\"}";
                return;
            }


            try
            {
                if (!validateClient.IsUserValidated())
                {
                    //result = "{\"iClass\":\"Danger\", \"iMessage\":\"Security " + UserName + ".\"}";
                    return;
                }
            }
            catch (Exception e)
            {
                //result = "{\"iClass\":\"Warning\", \"iMessage\":\"Error in application " + e.Message + "\"}";
                return;
            }
            #endregion


            Guid? FAQID = new Guid(Value[3]);
            Guid? iAccountQID = new Guid(Value[4]);

            HttpFileCollection files = HttpContext.Current.Request.Files;

            HttpPostedFile file = files[0];
            string fname;

            // Checking for Internet Explorer  
            if (HttpContext.Current.Request.Browser.Browser.ToUpper() == "IE" ||
                HttpContext.Current.Request.Browser.Browser.ToUpper() == "INTERNETEXPLORER")
            {
                string[] testfiles = file.FileName.Split(new char[] { '\\' });
                fname = testfiles[testfiles.Length - 1];
            }
            else
            {
                fname = file.FileName;
            }


            // Get the complete folder path and store the file inside it.
            System.IO.FileInfo info = new System.IO.FileInfo(fname);
            string filename = "/iForms/FxA/Fixed_Assets/Attachment/" + FAQID.ToString().Trim() + info.Extension;

            fname = HttpContext.Current.Server.MapPath(filename);

            info = new System.IO.FileInfo(fname);

            if (info.Exists)
                info.Delete();

            //fname = filename;
            file.SaveAs(fname);


            #region Paramater
            System.Guid? iSession = null;
            System.String iLang = this.LanguageCode;
            System.Int32? iProcess = null;
            System.Int32? SID = null;
            System.String Description = null;
            System.String iEntry = HttpContext.Current.User.Identity.Name;
            System.DateTime? iEntryTime = DateTime.Now;
            System.String iEntrySystem = "DMS-FxA-Fixed_Asset_Attachments";
            System.String iEntryDevice = HttpContext.Current.Request.ServerVariables["REMOTE_HOST"];
            System.String iUser = UserName;
            System.Int32? iMessage = null;
            System.String iMessageText = null;
            //System.Data.DataRow iAcc;

            //if (HttpContext.Current.Session["iAcc"] == null)
            //{
            //    //result = "{\"iClass\":\"Warning\", \"iiHrO_Objectsion\":\"Redirect\", \"iMessage\":\"Please select account first\"}";
            //    return;
            //}
            //else
            //{
            //    iAcc = (System.Data.DataRow)HttpContext.Current.Session["iAcc"];
            //}
            //iAccountQID = (Guid)iAcc["iQID"];
            #endregion

            iCore.FxA.iFxA_Fixed_Asset_Attachments iFxA_Fixed_Asset_Attachments = new iCore.FxA.iFxA_Fixed_Asset_Attachments(Hallmark);

            try
            {
                iFxA_Fixed_Asset_Attachments.iFxA_Fixed_Asset_Attachments_Sp_Ins(
                    iSession,
                    iLang,
                    ref iProcess,
                    FAQID,
                    SID,
                    filename,
                    Description,
                    iAccountQID,
                    iEntry,
                    iEntryTime,
                    iEntrySystem,
                    iEntryDevice,
                    iUser,
                    ref iMessage,
                    ref iMessageText);

                iMessageText = "Number of effected rows is " + iFxA_Fixed_Asset_Attachments.Rows.Count.ToString();
            }
            catch (Exception e)
            {
                //result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return;
            }

        }

        bool Accept(string name)
        {
            bool result = false;
            switch (name)
            {
                case "FAQID": result = true; break;
                case "SID": result = true; break;
                case "Attachment": result = true; break;
                case "Description": result = true; break;
                case "iAccountQID": result = true; break;
                case "iEntry": result = true; break;
                case "iEntryTime": result = true; break;
                case "iEntrySystem": result = true; break;
                case "iEntryDevice": result = true; break;
                case "iModify": result = true; break;
                case "iModifyTime": result = true; break;
                case "iModifySystem": result = true; break;
                case "iModifyDevice": result = true; break;
                case "iAccountQID_Name": result = true; break;
                case "FAQID_Name": result = true; break;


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
