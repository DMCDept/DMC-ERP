using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.Security;
using System.Web.Script.Services;
using System.Web.Services;
using System.ServiceModel.Web;
using System.Web.Script.Serialization;

namespace DMC_System.iServices.Lang
{
    /// <summary>
    /// Summary description for TableLocalizations
    /// </summary>
    [WebService(Namespace = "http://tempuri.org/")]
    [WebServiceBinding(ConformsTo = WsiProfiles.BasicProfile1_1)]
    [System.ComponentModel.ToolboxItem(false)]
    // To allow this Web Service to be called from script, using ASP.NET AJAX, uncomment the following line. 
    [System.Web.Script.Services.ScriptService]
    public class TableLocalizations : System.Web.Services.WebService
    {

        string LanguageCode = "en-us";
        string LanguageDirection = "ltr";
        string Hallmark = DMC_System.Properties.Settings.Default.Hallmark;
        iCore.Settings.Languages languages;

        public TableLocalizations()
        {
            languages = new iCore.Settings.Languages(Hallmark);
        }

        [WebMethod(EnableSession = true)]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string GenrateLangTabs(string[] Credential)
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



            JavaScriptSerializer Js = new JavaScriptSerializer();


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



            result = "{\"iClass\":\"Success\", \"iMessage\":\"" + "" + "\",\n";
            result += "\"iDataLang\":";
            result += Js.Serialize(langsrows);
            result += "\n}";

            return result;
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

            System.Guid? LanguageCultureQID = null;
            if (Data[1].Length != 0)
                LanguageCultureQID = new Guid(Data[1]);

            System.Guid? iAccountQID = null;
            if (Data[2].Length != 0)
                iAccountQID = new Guid(Data[2]);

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

            iCore.Sys.iSys_TableLocalizations TableLocalizations = new iCore.Sys.iSys_TableLocalizations(Hallmark);

            string iMessageText = "";
            System.Data.DataTable dataTable = null;

            try
            {
                dataTable = TableLocalizations.GetOrigin(
                    iQID,
                    LanguageCultureQID,
                    iAccountQID);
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

            System.Guid? LanguageCultureQID = null;
            if (Data[1].Length != 0)
                LanguageCultureQID = new Guid(Data[1]);

            System.Guid? iAccountQID = null;
            if (Data[2].Length != 0)
                iAccountQID = new Guid(Data[2]);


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

            iCore.Sys.iSys_TableLocalizations TableLocalizations = new iCore.Sys.iSys_TableLocalizations(Hallmark);

            string iMessageText = "";

            try
            {
                TableLocalizations.GetView(
                      iQID,
                      LanguageCultureQID,
                      iAccountQID);
                iMessageText = "Number of effected rows is " + TableLocalizations.Rows.Count.ToString();
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }


            JavaScriptSerializer Js = new JavaScriptSerializer();
            List<Dictionary<string, string>> rows = new List<Dictionary<string, string>>();
            Dictionary<string, string> row;


            foreach (System.Data.DataRow dr in TableLocalizations.Rows)
            {
                row = new Dictionary<string, string>();

                foreach (System.Data.DataColumn dc in TableLocalizations.Columns)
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
        public string iSys_TableLocalizations_Sp_Qry(string[] Credential, string[] Data)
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

            System.Guid? LanguageCultureQID = null;
            if (Data[1].Length != 0)
                LanguageCultureQID = new Guid(Data[1]);

            //System.Int32? ObjectID = null;
            //if (Data[2].Length != 0)
            //    ObjectID = Convert.ToInt16( (Data[2]));

            //System.Guid? Key1St = null;
            //if (Data[3].Length != 0)
            //    Key1St = new Guid(Data[3]);

            //System.Guid? Key2Nd = null;
            //if (Data[4].Length != 0)
            //    Key2Nd = new Guid(Data[4]);

            //System.Guid? Key3Rd = null;
            //if (Data[5].Length != 0)
            //    Key3Rd = new Guid(Data[5]);

            //System.Int16? Key4Th = null;
            //if (Data[6].Length != 0)
            //    Key4Th = Convert.ToInt16(Data[6]);

            //System.String KeyOther = null;
            //if (Data[7].Length != 0)
            //    KeyOther = Data[7];

            //System.String ColumnName = null;
            //if (Data[8].Length != 0)
            //    ColumnName = Data[8];


            System.Guid? iAccountQID = null;
            System.String iUser = UserName;
            System.Int32? iMessage = null;
            System.String iMessageText = null;

            System.String Top = null;
            if (Data[2].Length != 0)
                Top = Data[2];

            //System.String Columns = null;
            //if (Data[10].Length != 0)
            //    Columns = Data[10];

            System.String Where = null;
            if (Data[3].Length != 0)
                Where = Data[3];


            System.String Keyword = null;
            if (Data[4].Length != 0)
                Keyword = Data[4];


            System.String Order = null;
            if (Data[5].Length != 0)
                Order = Data[5];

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

            iCore.Sys.iSys_TableLocalizations TableLocalizations = new iCore.Sys.iSys_TableLocalizations(Hallmark);

            try
            {
                TableLocalizations.iSys_TableLocalizations_Sp_Qry(
             ref iAffectedRowsNo,
             iSession,
             iLang,
             ref iProcess,
             iQID,
             LanguageCultureQID,
             iAccountQID,
             iUser,
             ref iMessage,
             ref iMessageText,
             Top,
             Where,
             Keyword,
             Order);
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


            foreach (System.Data.DataRow dr in TableLocalizations.Rows)
            {
                row = new Dictionary<string, string>();

                foreach (System.Data.DataColumn dc in TableLocalizations.Columns)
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
        public string iSys_TableLocalizations_Sp_Query(string[] Credential, string[] Data)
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

            System.String ObjectName = null;
            if (Data[1].Length != 0)
                ObjectName = (Data[1]);

            System.Guid? Key1St = null;
            if (Data[2].Length != 0)
                Key1St = new Guid(Data[2]);

            System.Guid? Key2Nd = null;
            if (Data[3].Length != 0)
                Key2Nd = new Guid(Data[3]);

            System.Guid? Key3Rd = null;
            if (Data[4].Length != 0)
                Key3Rd = new Guid(Data[4]);

            System.Int16? Key4Th = null;
            if (Data[5].Length != 0)
                Key4Th = Convert.ToInt16(Data[5]);

            System.String KeyOther = null;
            if (Data[6].Length != 0)
                KeyOther = Data[6];

            System.String ColumnName = null;
            if (Data[7].Length != 0)
                ColumnName = Data[7];


            System.Guid? iAccountQID = null;
            System.String iUser = UserName;
            System.Int32? iMessage = null;
            System.String iMessageText = null;

            System.String Top = null;
            if (Data[8].Length != 0)
                Top = Data[8];

            System.String Columns = null;
            if (Data[9].Length != 0)
                Columns = Data[9];

            System.String Where = null;
            if (Data[10].Length != 0)
                Where = Data[10];


            System.String Keyword = null;
            if (Data[11].Length != 0)
                Keyword = Data[11];


            System.String Order = null;
            if (Data[12].Length != 0)
                Order = Data[12];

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

            iCore.Sys.iSys_TableLocalizations TableLocalizations = new iCore.Sys.iSys_TableLocalizations(Hallmark);

            try
            {
                TableLocalizations.iSys_TableLocalizations_Sp_Query(
             iSession,
             iLang,
             ref iProcess,
             iQID,
             ObjectName,
             Key1St,
             Key2Nd,
             Key3Rd,
             Key4Th,
             KeyOther,
             ColumnName,
             iAccountQID,
             iUser,
             ref iMessage,
             ref iMessageText,
             Top,
             Columns,
             Where,
             Keyword,
             Order);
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


            foreach (System.Data.DataRow dr in TableLocalizations.Rows)
            {
                row = new Dictionary<string, string>();

                foreach (System.Data.DataColumn dc in TableLocalizations.Columns)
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
        public string iSys_TableLocalizations_Sp_Ins(string[] Credential, string[] Data)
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

            System.Guid? LanguageCultureQID = null;
            if (Data[1].Length != 0)
                LanguageCultureQID = new Guid(Data[1]);

            System.Int16? ObjectID = null;
            if (Data[2].Length != 0)
                ObjectID = Convert.ToInt16(Data[2]);

            System.Guid? Key1St = null;
            if (Data[3].Length != 0)
                Key1St = new Guid(Data[3]);

            System.Guid? Key2Nd = null;
            if (Data[4].Length != 0)
                Key2Nd = new Guid(Data[4]);

            System.Guid? Key3Rd = null;
            if (Data[5].Length != 0)
                Key3Rd = new Guid(Data[5]);

            System.Int16? Key4Th = null;
            if (Data[6].Length != 0)
                Key4Th = Convert.ToInt16(Data[6]);

            System.String KeyOther = null;
            if (Data[7].Length != 0)
                KeyOther = Data[7];

            System.String ColumnName = null;
            if (Data[8].Length != 0)
                ColumnName = Data[8];

            System.String DataText = null;
            if (Data[9].Length != 0)
                DataText = Data[9];

            System.Guid? iAccountQID = null;
            if (Data[10].Length != 0)
                iAccountQID = new Guid(Data[10]);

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


            System.String iUser = null;
            if (Data[11].Length != 0)
                iUser = Data[11];

            System.Int32? iMessage = null;
            System.String iMessageText = null;



            #endregion

            iCore.Sys.iSys_TableLocalizations TableLocalizations = new iCore.Sys.iSys_TableLocalizations(Hallmark);


            try
            {
                #region iSys_TableLocalizations_Sp_Ins

                TableLocalizations.iSys_TableLocalizations_Sp_Ins(
                   iSession,
                   iLang,
                   ref iProcess,
                   ref iQID,
                   LanguageCultureQID,
                   ObjectID,
                   Key1St,
                   Key2Nd,
                   Key3Rd,
                   Key4Th,
                   KeyOther,
                   ColumnName,
                   DataText,
                   iAccountQID,
                   iUser,
                   ref iMessage,
                   ref iMessageText);
                #endregion
                iMessageText = "Number of effected rows is " + TableLocalizations.Rows.Count.ToString();
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }



            result = "{\"iClass\":\"Success\", \"iMessage\":\"" + iMessageText + "\",\n";
            result += "\"iData\":";
            result += GetTableLocalize(iQID);
            result += "\n}";

            return result;
        }

        [WebMethod(EnableSession = true)]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string iSys_TableLocalizations_Sp_Insert(string[] Credential, string[] Data)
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

            System.String ObjectName = null;
            if (Data[1].Length != 0)
                ObjectName = Data[1];

            System.Guid? Key1St = null;
            if (Data[2].Length != 0)
                Key1St = new Guid(Data[2]);

            System.Guid? Key2Nd = null;
            if (Data[3].Length != 0)
                Key2Nd = new Guid(Data[3]);

            System.Guid? Key3Rd = null;
            if (Data[4].Length != 0)
                Key3Rd = new Guid(Data[4]);

            System.Int16? Key4Th = null;
            if (Data[5].Length != 0)
                Key4Th = Convert.ToInt16(Data[5]);

            System.String KeyOther = null;
            if (Data[6].Length != 0)
                KeyOther = Data[6];

            System.String ColumnName = null;
            if (Data[7].Length != 0)
                ColumnName = Data[7];

            System.String DataText = null;
            if (Data[8].Length != 0)
                DataText = Data[8];

            System.Guid? iAccountQID = null;
            //if (Data[9].Length != 0)
            //    iAccountQID = new Guid(Data[9]);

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


            System.String iUser = null;
            if (Data[10].Length != 0)
                iUser = Data[10];

            System.Int32? iMessage = null;
            System.String iMessageText = null;



            #endregion

            iCore.Sys.iSys_TableLocalizations TableLocalizations = new iCore.Sys.iSys_TableLocalizations(Hallmark);


            try
            {
                #region iSys_TableLocalizations_Sp_Insert

                TableLocalizations.iSys_TableLocalizations_Sp_Insert(
                   iSession,
                   iLang,
                   ref iProcess,
                   ref iQID,
                   ObjectName,
                   Key1St,
                   Key2Nd,
                   Key3Rd,
                   Key4Th,
                   KeyOther,
                   ColumnName,
                   DataText,
                   iAccountQID,
                   iUser,
                   ref iMessage,
                   ref iMessageText);
                #endregion
                iMessageText = "Number of effected rows is " + TableLocalizations.Rows.Count.ToString();
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }



            result = "{\"iClass\":\"Success\", \"iMessage\":\"" + iMessageText + "\",\n";
            result += "\"iData\":";
            result += GetTableLocalizations(iQID);
            result += "\n}";

            return result;
        }

        [WebMethod(EnableSession = true)]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string Save(string[] Credential, string[] Data)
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
            System.String iUser = UserName;

            #endregion


            languages.ReadCookies(out this.LanguageCode, out this.LanguageDirection);



            #region Paramater
            System.Guid? iSession = null;

            System.String iLang = this.LanguageCode;

            System.Int32? iProcess = null;

            System.Guid? iQID = null;
            System.String ObjectName = Data[0];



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
                iAccountQID = (Guid)iAcc["iQID"];
            }


            string[] Keys = Data[1].Split('|');

            System.Guid? Key1St = null;
            System.Guid? Key2Nd = null;
            System.Guid? Key3Rd = null;
            System.Int32? Key4Th = null;
            System.String KeyOther = null;

            for (int p = 0; p < Keys.Length; p++)
            {
                if (!Key1St.HasValue)
                {
                    try
                    {
                        string[] val = Keys[p].Split('=');
                        Key1St = Guid.Parse(val[1]);
                        continue;
                    }
                    catch { }
                }

                if (!Key2Nd.HasValue && Keys.Length > 1)
                {
                    try
                    {
                        Key2Nd = Guid.Parse(Keys[p]);
                        continue;
                    }
                    catch { }

                }

                if (!Key3Rd.HasValue && Keys.Length > 2)
                {
                    try
                    {
                        Key3Rd = Guid.Parse(Keys[p]);
                        continue;
                    }
                    catch { }

                }

                if (Key4Th == null && Keys.Length > 3)
                {
                    try
                    {
                        Key4Th = Int32.Parse(Keys[p]);
                        continue;
                    }
                    catch { }
                }

                if (KeyOther == null && Keys.Length > 4)
                {
                    try
                    {
                        if (Keys[p].Length > 0)
                            if (KeyOther == null)
                                KeyOther = Keys[p];
                            else
                                KeyOther += "," + Keys[p];
                        continue;
                    }
                    catch { }
                }
            }



            System.Int32? iMessage = null;
            System.String iMessageText = null;



            #endregion
            string iLangTrx = null;
            int FieldNumber = 0;
            for (int field = 2; field < Data.Length; field++)
            {
                System.String ColumnName = null;
                System.String DataText = null;

                iCore.Sys.iSys_TableLocalizations TableLocalizations = new iCore.Sys.iSys_TableLocalizations(Hallmark);

                if (Data[field].StartsWith("Langs:"))
                {
                    string NextLang = Data[field].Replace("Langs:", "");
                    if (iLangTrx != null || iLangTrx != NextLang)
                    {
                        iLangTrx = Data[field].Replace("Langs:", "");
                        continue;
                    }
                }

                string[] LocData = Data[field].Split('|');

                ColumnName = LocData[0];
                DataText = LocData[1];

                try
                {
                    int test = 0;
                    #region Save
                    #region iSys_TableLocalizations_Sp_Insert
                    test = TableLocalizations.iSys_TableLocalizations_Sp_Insert(iSession,
                          iLangTrx,
                          ref iProcess,
                          ref iQID,
                          ObjectName,
                          Key1St,
                          Key2Nd,
                          Key3Rd,
                          Key4Th,
                          KeyOther,
                          ColumnName,
                          DataText,
                          iAccountQID,
                          iUser,
                          ref iMessage,
                          ref iMessageText);
                    #endregion


                    if (test == 0) 
                    {
                        #region iSys_TableLocalizations_Sp_Insert
                        iQID = null;
                        TableLocalizations.iSys_TableLocalizations_Sp_Insert(
                           iSession,
                           iLangTrx,
                           ref iProcess,
                           ref iQID,
                           ObjectName,
                           Key1St,
                           Key2Nd,
                           Key3Rd,
                           Key4Th,
                           KeyOther,
                           ColumnName,
                           DataText,
                           iAccountQID,
                           iUser,
                           ref iMessage,
                           ref iMessageText);
                        #endregion

                    }
                    else
                        #region iSys_TableLocalizations_Sp_Update
                        TableLocalizations.iSys_TableLocalizations_Sp_Update(
                           iSession,
                          iLangTrx,
                          ref iProcess,
                          iQID,
                          ObjectName,
                          Key1St,
                          Key2Nd,
                          Key3Rd,
                          Key4Th,
                          KeyOther,
                          ColumnName,
                          DataText,
                          iAccountQID,
                          iUser,
                          ref iMessage,
                          ref iMessageText
                           );
                    #endregion

                    FieldNumber++;
                    #endregion
                    //
                }
                catch (Exception e)
                {
                    result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                    return result;
                }

            }

            iMessageText = "Number of fields is " + FieldNumber.ToString();
            result = "{\"iClass\":\"Success\", \"iMessage\":\"" + iMessageText + "\"}";

            return result;
        }

        [WebMethod(EnableSession = true)]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string iSys_TableLocalizations_Sp_Upd(string[] Credential, string[] Data)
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

            System.Guid? LanguageCultureQID = null;
            if (Data[2].Length != 0)
                LanguageCultureQID = new Guid(Data[2]);

            System.Int16? ObjectID = null;
            if (Data[3].Length != 0)
                ObjectID = Convert.ToInt16(Data[3]);

            System.Guid? Key1St = null;
            if (Data[4].Length != 0)
                Key1St = new Guid(Data[4]);

            System.Guid? Key2Nd = null;
            if (Data[5].Length != 0)
                Key2Nd = new Guid(Data[5]);


            System.Guid? Key3Rd = null;
            if (Data[6].Length != 0)
                Key3Rd = new Guid(Data[6]);

            System.Int16? Key4Th = null;
            if (Data[7].Length != 0)
                Key4Th = Convert.ToInt16(Data[7]);

            System.String KeyOther = null;
            if (Data[8].Length != 0)
                KeyOther = Data[8];

            System.String ColumnName = null;
            if (Data[9].Length != 0)
                ColumnName = Data[9];

            System.String DataText = null;
            if (Data[10].Length != 0)
                DataText = Data[10];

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
                iAccountQID = (Guid)iAcc["iQID"];
            };


            System.String iUser = null;
            if (Data[10].Length != 0)
                iUser = Data[10];

            System.Int32? iMessage = null;
            System.String iMessageText = null;



            #endregion

            iCore.Sys.iSys_TableLocalizations TableLocalizations = new iCore.Sys.iSys_TableLocalizations(Hallmark);


            try
            {
                #region iSys_TableLocalizations_Sp_Upd
                TableLocalizations.iSys_TableLocalizations_Sp_Upd(
                   iSession,
                   iLang,
                   ref iProcess,
                   iQID,
                   iQIDOld,
                   LanguageCultureQID,
                   ObjectID,
                   Key1St,
                   Key2Nd,
                   Key3Rd,
                   Key4Th,
                   KeyOther,
                   ColumnName,
                   DataText,
                   iAccountQID,
                   iUser,
                   ref iMessage,
                   ref iMessageText);
                #endregion
                iMessageText = "Number of effected rows is " + TableLocalizations.Rows.Count.ToString();
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }


            JavaScriptSerializer Js = new JavaScriptSerializer();
            List<Dictionary<string, string>> rows = new List<Dictionary<string, string>>();
            Dictionary<string, string> row;


            foreach (System.Data.DataRow dr in TableLocalizations.Rows)
            {
                row = new Dictionary<string, string>();

                foreach (System.Data.DataColumn dc in TableLocalizations.Columns)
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
        public string iSys_TableLocalizations_Sp_Update(string[] Credential, string[] Data)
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

            System.String ObjectName = null;
            if (Data[1].Length != 0)
                ObjectName = Data[1];

            System.Guid? Key1St = null;
            if (Data[2].Length != 0)
                Key1St = new Guid(Data[2]);

            System.Guid? Key2Nd = null;
            if (Data[3].Length != 0)
                Key2Nd = new Guid(Data[3]);


            System.Guid? Key3Rd = null;
            if (Data[4].Length != 0)
                Key3Rd = new Guid(Data[4]);

            System.Int16? Key4Th = null;
            if (Data[5].Length != 0)
                Key4Th = Convert.ToInt16(Data[5]);

            System.String KeyOther = null;
            if (Data[6].Length != 0)
                KeyOther = Data[6];

            System.String ColumnName = null;
            if (Data[7].Length != 0)
                ColumnName = Data[7];

            System.String DataText = null;
            if (Data[8].Length != 0)
                DataText = Data[8];

            System.Guid? iAccountQID = null; ;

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
            };


            System.String iUser = null;
            //if (Data[9].Length != 0)
            //    iUser = Data[9];

            System.Int32? iMessage = null;
            System.String iMessageText = null;



            #endregion

            iCore.Sys.iSys_TableLocalizations TableLocalizations = new iCore.Sys.iSys_TableLocalizations(Hallmark);


            try
            {
                #region iSys_TableLocalizations_Sp_Update
                TableLocalizations.iSys_TableLocalizations_Sp_Update(
                   iSession,
                   iLang,
                   ref iProcess,
                   iQID,
                   ObjectName,
                   Key1St,
                   Key2Nd,
                   Key3Rd,
                   Key4Th,
                   KeyOther,
                   ColumnName,
                   DataText,
                   iAccountQID,
                   iUser,
                   ref iMessage,
                   ref iMessageText);
                #endregion
                iMessageText = "Number of effected rows is " + TableLocalizations.Rows.Count.ToString();
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }


            JavaScriptSerializer Js = new JavaScriptSerializer();
            List<Dictionary<string, string>> rows = new List<Dictionary<string, string>>();
            Dictionary<string, string> row;


            foreach (System.Data.DataRow dr in TableLocalizations.Rows)
            {
                row = new Dictionary<string, string>();

                foreach (System.Data.DataColumn dc in TableLocalizations.Columns)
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

            //System.Guid? LanguageCultureQID = null;
            //if (Data[1].Length != 0)
            //    LanguageCultureQID = new Guid(Data[1]);

            //System.Int16? ObjectID = null;
            //if (Data[2].Length != 0)
            //    ObjectID = Convert.ToInt16(Data[2]);

            //System.Guid? Key1St = null;
            //if (Data[3].Length != 0)
            //    Key1St = new Guid(Data[3]);

            //System.Guid? Key2Nd = null;
            //if (Data[4].Length != 0)
            //    Key2Nd = new Guid(Data[4]);

            //System.Guid? Key3Rd = null;
            //if (Data[5].Length != 0)
            //    Key3Rd = new Guid(Data[5]);

            //System.Int16? Key4Th = null;
            //if (Data[6].Length != 0)
            //    Key4Th = Convert.ToInt16(Data[6]);

            //System.String KeyOther = null;
            //if (Data[7].Length != 0)
            //    KeyOther = Data[7];

            //System.String ColumnName = null;
            //if (Data[8].Length != 0)
            //    ColumnName = Data[8];
            System.String iUser = null;
            System.Int32? iMessage = null;
            System.String iMessageText = null;
            System.Boolean iDeleteRelatedData = false;
            System.Int32? iReference = null;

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

            iCore.Sys.iSys_TableLocalizations TableLocalizations = new iCore.Sys.iSys_TableLocalizations(Hallmark);


            try
            {
                TableLocalizations.iSys_TableLocalizations_Sp_Del(
             iSession,
             iLang,
             ref iProcess,
             iQID,
             //LanguageCultureQID,
             //ObjectID,
             //Key1St,
             //Key2Nd,
             //Key3Rd,
             //Key4Th,
             //KeyOther,
             //ColumnName,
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
            JavaScriptSerializer Js = new JavaScriptSerializer();
            List<Dictionary<string, string>> rows = new List<Dictionary<string, string>>();
            Dictionary<string, string> row;


            foreach (System.Data.DataRow dr in TableLocalizations.Rows)
            {
                row = new Dictionary<string, string>();

                foreach (System.Data.DataColumn dc in TableLocalizations.Columns)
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
        public string iSys_TableLocalizations_Sp_Delete(string[] Credential, string[] Data)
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

            System.String ObjectName = null;
            if (Data[1].Length != 0)
                ObjectName = Data[1];

            System.Guid? Key1St = null;
            if (Data[2].Length != 0)
                Key1St = new Guid(Data[2]);

            System.Guid? Key2Nd = null;
            if (Data[3].Length != 0)
                Key2Nd = new Guid(Data[3]);

            System.Guid? Key3Rd = null;
            if (Data[4].Length != 0)
                Key3Rd = new Guid(Data[4]);

            System.Int16? Key4Th = null;
            if (Data[5].Length != 0)
                Key4Th = Convert.ToInt16(Data[5]);

            System.String KeyOther = null;
            if (Data[6].Length != 0)
                KeyOther = Data[6];

            System.String ColumnName = null;
            if (Data[7].Length != 0)
                ColumnName = Data[7];

            System.Int32? iMessage = null;
            System.String iMessageText = null;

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

            iCore.Sys.iSys_TableLocalizations TableLocalizations = new iCore.Sys.iSys_TableLocalizations(Hallmark);


            try
            {
                TableLocalizations.iSys_TableLocalizations_Sp_Delete(
             iSession,
             iLang,
             ref iProcess,
             iQID,
             ObjectName,
             Key1St,
             Key2Nd,
             Key3Rd,
             Key4Th,
             KeyOther,
             ColumnName,
             ref iMessage,
             ref iMessageText);
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }
            JavaScriptSerializer Js = new JavaScriptSerializer();
            List<Dictionary<string, string>> rows = new List<Dictionary<string, string>>();
            Dictionary<string, string> row;


            foreach (System.Data.DataRow dr in TableLocalizations.Rows)
            {
                row = new Dictionary<string, string>();

                foreach (System.Data.DataColumn dc in TableLocalizations.Columns)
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

        string GetTableLocalize(System.Guid? iQID)
        {
            string result = "";

            languages.ReadCookies(out this.LanguageCode, out this.LanguageDirection);

            #region Paramater
            System.Int32 iAffectedRowsNo = 0;
            System.Guid? iSession = null;
            System.String iLang = null;
            System.Int32? iProcess = null;
            //System.Guid? iQID = null;
            System.Guid? LanguageCultureQID = null;
            //System.Int32? ObjectID = null;
            //System.Guid? Key1St = null;
            //System.Guid? Key2Nd = null;
            //System.Guid? Key3Rd = null;
            //System.Int32? Key4Th = null;
            //System.String KeyOther = null;
            //System.String ColumnName = null;
            System.Guid? iAccountQID = null;
            System.String iUser = null;
            System.Int32? iMessage = null;
            System.String iMessageText = null;
            System.String Top = "Top 1";
            //  System.String Columns = null;
            System.String Where = null;
            System.String Keyword = null;
            System.String Order = null;
            System.Data.DataRow iAcc;
            iAcc = (System.Data.DataRow)HttpContext.Current.Session["iAcc"];
            iAccountQID = (Guid)iAcc["iQID"];
            #endregion

            iCore.Sys.iSys_TableLocalizations TableLocalizations = new iCore.Sys.iSys_TableLocalizations(Hallmark);
            #region GetTableLocalizations
            TableLocalizations.iSys_TableLocalizations_Sp_Qry(
                ref iAffectedRowsNo,
             iSession,
             iLang,
            ref iProcess,
             iQID,
             LanguageCultureQID,
             //ObjectID,
             //Key1St,
             //Key2Nd,
             //Key3Rd,
             //Key4Th,
             //KeyOther,
             //ColumnName,
             iAccountQID,
             iUser,
            ref iMessage,
            ref iMessageText,
             Top,
            //Columns,
             Where,
             Keyword,
             Order);
            #endregion
            JavaScriptSerializer Js = new JavaScriptSerializer();
            List<Dictionary<string, string>> rows = new List<Dictionary<string, string>>();
            Dictionary<string, string> row;


            foreach (System.Data.DataRow dr in TableLocalizations.Rows)
            {
                row = new Dictionary<string, string>();

                foreach (System.Data.DataColumn dc in TableLocalizations.Columns)
                {
                    row.Add(dc.ColumnName, dr[dc.ColumnName].ToString());
                }

                rows.Add(row);
            }
            result += Js.Serialize(rows);
            return result;
        }

        string GetTableLocalizations(System.Guid? iQID)
        {
            string result = "";

            languages.ReadCookies(out this.LanguageCode, out this.LanguageDirection);

            #region Paramater
            //System.Int32 iAffectedRowsNo = 0;
            System.Guid? iSession = null;
            System.String iLang = null;
            System.Int32? iProcess = null;
            //System.Guid? iQID = null;
            System.String ObjectName = null;
            System.Guid? Key1St = null;
            System.Guid? Key2Nd = null;
            System.Guid? Key3Rd = null;
            System.Int32? Key4Th = null;
            System.String KeyOther = null;
            System.String ColumnName = null;
            System.Guid? iAccountQID = null;
            System.String iUser = null;
            System.Int32? iMessage = null;
            System.String iMessageText = null;
            System.String Top = "Top 1";
            System.String Columns = null;
            System.String Where = null;
            System.String Keyword = null;
            System.String Order = null;
            System.Data.DataRow iAcc;
            iAcc = (System.Data.DataRow)HttpContext.Current.Session["iAcc"];
            iAccountQID = (Guid)iAcc["iQID"];
            #endregion

            iCore.Sys.iSys_TableLocalizations TableLocalizations = new iCore.Sys.iSys_TableLocalizations(Hallmark);
            #region GetTableLocalizations
            TableLocalizations.iSys_TableLocalizations_Sp_Query(
             iSession,
             iLang,
            ref iProcess,
             iQID,
             ObjectName,
             Key1St,
             Key2Nd,
             Key3Rd,
             Key4Th,
             KeyOther,
             ColumnName,
             iAccountQID,
             iUser,
            ref iMessage,
            ref iMessageText,
             Top,
            Columns,
             Where,
             Keyword,
             Order);
            #endregion
            JavaScriptSerializer Js = new JavaScriptSerializer();
            List<Dictionary<string, string>> rows = new List<Dictionary<string, string>>();
            Dictionary<string, string> row;


            foreach (System.Data.DataRow dr in TableLocalizations.Rows)
            {
                row = new Dictionary<string, string>();

                foreach (System.Data.DataColumn dc in TableLocalizations.Columns)
                {
                    row.Add(dc.ColumnName, dr[dc.ColumnName].ToString());
                }

                rows.Add(row);
            }
            result += Js.Serialize(rows);
            return result;
        }

        bool Accept(string name)
        {
            bool result = false;
            switch (name)
            {
                case "iQID": result = true; break;
                case "LanguageCultureQID": result = true; break;
                case "ObjectID": result = true; break;
                case "Key1St": result = true; break;
                case "Key2Nd": result = true; break;
                case "Key3Rd": result = true; break;
                case "Key4Th": result = true; break;
                case "KeyOther": result = true; break;
                case "ColumnName": result = true; break;
                case "DataText": result = true; break;
                case "iAccountQID": result = true; break;
                case "LanguageCultureQID_Name": result = true; break;
                case "iAccountQID_Name": result = true; break;
                default: result = false; break;
            }
            return result;
        }
    }
}
