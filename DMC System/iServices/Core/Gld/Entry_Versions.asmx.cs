using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.Security;
using System.Web.Script.Services;
using System.Web.Services;
using System.ServiceModel.Web;
using System.Web.Script.Serialization;

namespace DMC_System.iServices.Core.Gld
{
    /// <summary>
    /// Summary description for Account_Analytical_Units
    /// </summary>
    [WebService(Namespace = "http://tempuri.org/")]
    [WebServiceBinding(ConformsTo = WsiProfiles.BasicProfile1_1)]
    [System.ComponentModel.ToolboxItem(false)]
    // To allow this Web Service to be called from script, using ASP.NET AJAX, uncomment the following line. 
    [System.Web.Script.Services.ScriptService]
    public class Entry_Versions : System.Web.Services.WebService
    {
        string LanguageCode = "en-us";
        string LanguageDirection = "ltr";
        string Hallmark = DMC_System.Properties.Settings.Default.Hallmark;
        iCore.Settings.Languages languages;

        public Entry_Versions()
        {
            languages = new iCore.Settings.Languages(Hallmark);
        }

        bool Accept(string name)
        {
            bool result = false;
            switch (name)
            {
                case "ChartQID": result = true; break;
                case "AccountQID": result = true; break;
                case "AnalyticalQID": result = true; break;
                case "AUnitQID": result = true; break;
                case "ValPct": result = true; break;
                case "Value": result = true; break;
                case "Note": result = true; break;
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

            #region Paramater
            System.Guid? ChartQID = null;
            if (Data[0].Length != 0)
                ChartQID = new Guid(Data[0]);

            System.Guid? EntryQID = null;
            if (Data[0].Length != 0)
                EntryQID = new Guid(Data[0]);

            System.Int16? VersionID = null;
            if (Data[0].Length != 0)
                VersionID = Convert.ToInt16(Data[0]);

            System.Guid? CurrencyQID = null;
            if (Data[0].Length != 0)
                CurrencyQID = new Guid(Data[0]);

            System.Guid? AccountQID = null;
            if (Data[1].Length != 0)
                AccountQID = new Guid(Data[1]);

            System.Guid? AnalyticalQID = null;
            if (Data[2].Length != 0)
                AnalyticalQID = new Guid(Data[2]);

            System.Guid? AUnitQID = null;
            if (Data[3].Length != 0)
                AUnitQID = new Guid(Data[3]);

            System.Guid? iAccountQID = null;
            if (Data[4].Length != 0)
                iAccountQID = new Guid(Data[4]);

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

            iCore.GLD.iGld_Entry_Versions Entry_Versions = new iCore.GLD.iGld_Entry_Versions(Hallmark);

            string iMessageText = "";
            System.Data.DataTable dataTable = null;

            try
            {
                dataTable = Entry_Versions.GetOrigin(
                    ChartQID,
                    EntryQID,
                    VersionID,
                    CurrencyQID,
                    AccountQID,
                    AnalyticalQID,
                    AUnitQID,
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
            System.Guid? ChartQID = null;
            if (Data[0].Length != 0)
                ChartQID = new Guid(Data[0]);

            System.Guid? EntryQID = null;
            if (Data[0].Length != 0)
                EntryQID = new Guid(Data[0]);

            System.Int16? VersionID = null;
            if (Data[0].Length != 0)
                VersionID = Convert.ToInt16(Data[0]);

            System.Guid? CurrencyQID = null;
            if (Data[0].Length != 0)
                CurrencyQID = new Guid(Data[0]);

            System.Guid? AccountQID = null;
            if (Data[1].Length != 0)
                AccountQID = new Guid(Data[1]);

            System.Guid? AnalyticalQID = null;
            if (Data[2].Length != 0)
                AnalyticalQID = new Guid(Data[2]);

            System.Guid? AUnitQID = null;
            if (Data[3].Length != 0)
                AUnitQID = new Guid(Data[3]);

            System.Guid? iAccountQID = null;
            if (Data[4].Length != 0)
                iAccountQID = new Guid(Data[4]);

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

            iCore.GLD.iGld_Entry_Versions Entry_Versions = new iCore.GLD.iGld_Entry_Versions(Hallmark);

            string iMessageText = "";
            //System.Data.DataTable dataTable = null;

            try
            {
                 Entry_Versions.GetView(
                    ChartQID,
                    EntryQID,
                    VersionID,
                    CurrencyQID,
                    AccountQID,
                    AnalyticalQID,
                    AUnitQID,
                    iAccountQID);
                iMessageText = "Number of effected rows is " + Entry_Versions.Rows.Count.ToString();
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }


            JavaScriptSerializer Js = new JavaScriptSerializer();
            List<Dictionary<string, string>> rows = new List<Dictionary<string, string>>();
            Dictionary<string, string> row;


            foreach (System.Data.DataRow dr in Entry_Versions.Rows)
            {
                row = new Dictionary<string, string>();

                foreach (System.Data.DataColumn dc in Entry_Versions.Columns)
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
        public string iGld_Entry_Versions_Qry(string[] Credential, string[] Data)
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
            System.Int32 iAffectedRowsNo = 0;
            System.Guid? iSession = null;
            System.String iLang = this.LanguageCode;
            System.Int32? iProcess = null;

            System.Guid? ChartQID = null;
            if (Data[0].Length != 0)
                ChartQID = new Guid(Data[0]);

            System.Guid? EntryQID = null;
            if (Data[3].Length != 0)
                EntryQID = new Guid(Data[3]);

            System.Int16? VersionID = null;
            if (Data[3].Length != 0)
                VersionID = Convert.ToInt16(Data[3]);


            System.Guid? CurrencyQID = null;
            if (Data[3].Length != 0)
                CurrencyQID = new Guid(Data[3]);

            System.Guid? AccountQID = null;
            if (Data[3].Length != 0)
                AccountQID = new Guid(Data[3]);

            System.Guid? AnalyticalQID = null;
            if (Data[3].Length != 0)
                AnalyticalQID = new Guid(Data[3]);

            System.Guid? AUnitQID = null;
            if (Data[3].Length != 0)
                AUnitQID = new Guid(Data[3]);

            System.Guid? iAccountQID = null;
            System.String iUser = UserName;
            System.Int32? iMessage = null;
            System.String iMessageText = null;


            System.String Top = null;
            if (Data[2].Length != 0)
                Top = Data[2];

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
            }
            iAccountQID = (Guid)iAcc["iQID"];
            #endregion

            iCore.GLD.iGld_Entry_Versions Entry_Versions = new iCore.GLD.iGld_Entry_Versions(Hallmark);

            try
            {
                Entry_Versions.iGld_Entry_Versions_Sp_Qry(
             ref iAffectedRowsNo,
             iSession,
             iLang,
             ref iProcess,
             ChartQID,
             EntryQID,
             VersionID,
             CurrencyQID,
             AccountQID,
             AnalyticalQID,
             AUnitQID,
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


            foreach (System.Data.DataRow dr in Entry_Versions.Rows)
            {
                row = new Dictionary<string, string>();

                foreach (System.Data.DataColumn dc in Entry_Versions.Columns)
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
        public string iGld_Entry_Versions_Qry_Count(string[] Credential, string[] Data)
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
            System.Int32 iAffectedRowsNo = 0;
            System.Guid? iSession = null;
            System.String iLang = this.LanguageCode;
            System.Int32? iProcess = null;

            System.Guid? ChartQID = null;
            if (Data[0].Length != 0)
                ChartQID = new Guid(Data[0]);

            System.Guid? EntryQID = null;
            if (Data[3].Length != 0)
                EntryQID = new Guid(Data[3]);

            System.Int16? VersionID = null;
            if (Data[3].Length != 0)
                VersionID = Convert.ToInt16(Data[3]);

            System.Guid? CurrencyQID = null;
            if (Data[3].Length != 0)
                CurrencyQID = new Guid(Data[3]);

            System.Guid? AccountQID = null;
            if (Data[3].Length != 0)
                AccountQID = new Guid(Data[3]);

            System.Guid? AnalyticalQID = null;
            if (Data[3].Length != 0)
                AnalyticalQID = new Guid(Data[3]);

            System.Guid? AUnitQID = null;
            if (Data[3].Length != 0)
                AUnitQID = new Guid(Data[3]);

            System.Guid? iAccountQID = null;
            System.String iUser = UserName;
            System.Int32? iMessage = null;
            System.String iMessageText = null;

            System.String Where = null;
            if (Data[3].Length != 0)
                Where = Data[3];

            System.String Keyword = null;
            if (Data[4].Length != 0)
                Keyword = Data[4];

            System.Int32? NoOfRecords = null;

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

            iCore.GLD.iGld_Entry_Versions Entry_Versions = new iCore.GLD.iGld_Entry_Versions(Hallmark);

            try
            {
                Entry_Versions.iGld_Entry_Versions_Sp_Qry_Count(
             ref iAffectedRowsNo,
             iSession,
             iLang,
             ref iProcess,
             ChartQID,
             EntryQID,
             VersionID,
             CurrencyQID,
             AccountQID,
             AnalyticalQID,
             AUnitQID,
             iAccountQID,
             iUser,
             ref iMessage,
             ref iMessageText,
             Where,
             Keyword,
             ref NoOfRecords);
                iMessageText = "Number of effected rows is " + NoOfRecords.ToString();
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }


            result = "{\"iClass\":\"Success\", \"iMessage\":\"" + iMessageText + "\",\n";
            result += "\"iData\":";
            result += "\n}";

            return NoOfRecords.ToString();

        }

        [WebMethod(EnableSession = true)]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string iGld_Entry_Versions_Ins(string[] Credential, string[] Data)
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
            //System.Int32 iAffectedRowsNo = 0;
            System.Guid? iSession = null;
            System.String iLang = this.LanguageCode;
            System.Int32? iProcess = null;

            System.Guid? ChartQID = null;
            if (Data[0].Length != 0)
                ChartQID = new Guid(Data[0]);

            System.Guid? EntryQID = null;
            if (Data[0].Length != 0)
                EntryQID = new Guid(Data[0]);

            System.Int16? VersionID = null;
            if (Data[0].Length != 0)
                VersionID = Convert.ToInt16(Data[0]);

            

            System.Guid? YearQID = null;
            if (Data[0].Length != 0)
                YearQID = new Guid(Data[0]);

            System.Guid? PeriodQID = null;
            if (Data[0].Length != 0)
                PeriodQID = new Guid(Data[0]);

            System.String iUID = null;
            if (Data[0].Length != 0)
                iUID = Data[0];


            System.DateTime? Date = null;
            if (Data[0].Length != 0)
                Date = Convert.ToDateTime(Data[0]);

            System.String Description = null;
            if (Data[0].Length != 0)
                Description = Data[0];

            System.String SystemDescription = null;
            if (Data[0].Length != 0)
                SystemDescription = Data[0];


            System.Guid? AccountantQID = null;
            if (Data[0].Length != 0)
                AccountantQID = new Guid(Data[0]);

            System.Guid? ByAccountantQID = null;
            if (Data[0].Length != 0)
                ByAccountantQID = new Guid(Data[0]);

            System.Boolean? IsConfirmed = null;
            if (Data[0].Length != 0)
                IsConfirmed = Convert.ToBoolean(Data[0]);

           

            System.Guid? CurrencyQID = null;
            if (Data[0].Length != 0)
                CurrencyQID = new Guid(Data[0]);

            System.Guid? AccountQID = null;
            if (Data[0].Length != 0)
                AccountQID = new Guid(Data[0]);

            System.Guid? AnalyticalQID = null;
            if (Data[0].Length != 0)
                AnalyticalQID = new Guid(Data[0]);

            System.Guid? AUnitQID = null;
            if (Data[0].Length != 0)
                AUnitQID = new Guid(Data[0]);

            System.Guid? BankAccountQID = null;
            if (Data[0].Length != 0)
                BankAccountQID = new Guid(Data[0]);


            System.Guid? ClassID = null;
            if (Data[0].Length != 0)
                ClassID = new Guid(Data[0]);

            System.Guid? CategoryID = null;
            if (Data[0].Length != 0)
                CategoryID = new Guid(Data[0]);



            System.Decimal? TotalDebit = null;
            if (Data[0].Length != 0)
                TotalDebit = Convert.ToDecimal(Data[0]);

           

            System.Decimal? TotalCredit = null;
            if (Data[0].Length != 0)
                TotalCredit = Convert.ToDecimal(Data[0]);

            

            System.Decimal? ValueDiff = null;
            if (Data[0].Length != 0)
                ValueDiff = Convert.ToDecimal(Data[0]);

            System.Boolean? IsClosed = null;
            if (Data[0].Length != 0)
                IsClosed = Convert.ToBoolean(Data[0]);

            System.Guid? VersionAccountantQID = null;
            if (Data[0].Length != 0)
                VersionAccountantQID = new Guid(Data[0]);

            System.Boolean? IsTemplate = null;
            if (Data[0].Length != 0)
                IsTemplate = Convert.ToBoolean(Data[0]);

            System.Boolean? IsDeleted = null;
            if (Data[0].Length != 0)
                IsDeleted = Convert.ToBoolean(Data[0]);

            System.Guid? iAccountQID = null;

            System.String iEntry = null;
            if (Data[3].Length != 0)
                iEntry = Data[3];

            System.DateTime? iEntryTime = null;
            if (Data[3].Length != 0)
                iEntryTime = Convert.ToDateTime(Data[3]);

            System.String iEntrySystem = null;
            if (Data[3].Length != 0)
                iEntrySystem = Data[3];

            System.String iEntryDevice = null;
            if (Data[3].Length != 0)
                iEntryDevice = Data[3];

            System.String iUser = UserName;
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
            iAccountQID = (Guid)iAcc["iQID"];
            #endregion

            iCore.GLD.iGld_Entry_Versions Entry_Versions = new iCore.GLD.iGld_Entry_Versions(Hallmark);

            try
            {
                Entry_Versions.iGld_Entry_Versions_Sp_Ins(
             iSession,
             iLang,
             ref iProcess,
             ChartQID,
             EntryQID,
             VersionID,
             YearQID,
             PeriodQID,
             iUID,
             Date,
             Description,
             SystemDescription,
             AccountantQID,
             ByAccountantQID,
             IsConfirmed,
             CurrencyQID,
             AccountQID,
             AnalyticalQID,
             AUnitQID,
             BankAccountQID,
             ClassID,
             CategoryID,
             TotalDebit,
             TotalCredit,
             ValueDiff,
             IsClosed,
             VersionAccountantQID,
             IsTemplate,
             IsDeleted,
             iAccountQID,
             iEntry,
             iEntryTime,
             iEntrySystem,
             iEntryDevice,
             iUser,
            ref iMessage,
            ref iMessageText);
                iMessageText = "Number of effected rows is " + Entry_Versions.Rows.Count.ToString();
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }


            result = "{\"iClass\":\"Success\", \"iMessage\":\"" + iMessageText + "\",\n";
            result += "\"iData\":";
            //result += Get_iGld_Entry_Auditing_Qry(ChartQID);
            result += "\n}";

            return result;
        }

        [WebMethod(EnableSession = true)]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string iGld_Entry_Versions_Upd(string[] Credential, string[] Data)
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
            System.Guid? iSession = null;
            System.String iLang = this.LanguageCode;
            System.Int32? iProcess = null;

            System.Guid? ChartQID = null;
            if (Data[0].Length != 0)
                ChartQID = new Guid(Data[0]);

            System.Guid? ChartQIDOld = null;
            if (Data[0].Length != 0)
                ChartQIDOld = new Guid(Data[0]);

            System.Guid? EntryQID = null;
            if (Data[0].Length != 0)
                EntryQID = new Guid(Data[0]);

            System.Guid? EntryQIDOld = null;
            if (Data[0].Length != 0)
                EntryQIDOld = new Guid(Data[0]);

            System.Int16? VersionID = null;
            if (Data[0].Length != 0)
                VersionID = Convert.ToInt16(Data[0]);

            System.Int16? VersionIDOld = null;
            if (Data[0].Length != 0)
                VersionIDOld = Convert.ToInt16(Data[0]);

            System.Guid? YearQID = null;
            if (Data[0].Length != 0)
                YearQID = new Guid(Data[0]);

            System.Guid? PeriodQID = null;
            if (Data[0].Length != 0)
                PeriodQID = new Guid(Data[0]);

            System.String iUID = null;
            if (Data[0].Length != 0)
                iUID = Data[0];


            System.DateTime? Date = null;
            if (Data[0].Length != 0)
                Date = Convert.ToDateTime(Data[0]);

            System.String Description = null;
            if (Data[0].Length != 0)
                Description = Data[0];

            System.String SystemDescription = null;
            if (Data[0].Length != 0)
                SystemDescription = Data[0];


            System.Guid? AccountantQID = null;
            if (Data[0].Length != 0)
                AccountantQID = new Guid(Data[0]);

            System.Guid? ByAccountantQID = null;
            if (Data[0].Length != 0)
                ByAccountantQID = new Guid(Data[0]);

            System.Boolean? IsConfirmed = null;
            if (Data[0].Length != 0)
                IsConfirmed = Convert.ToBoolean(Data[0]);



            System.Guid? CurrencyQID = null;
            if (Data[0].Length != 0)
                CurrencyQID = new Guid(Data[0]);

            System.Guid? AccountQID = null;
            if (Data[0].Length != 0)
                AccountQID = new Guid(Data[0]);

            System.Guid? AnalyticalQID = null;
            if (Data[0].Length != 0)
                AnalyticalQID = new Guid(Data[0]);

            System.Guid? AUnitQID = null;
            if (Data[0].Length != 0)
                AUnitQID = new Guid(Data[0]);

            System.Guid? BankAccountQID = null;
            if (Data[0].Length != 0)
                BankAccountQID = new Guid(Data[0]);


            System.Guid? ClassID = null;
            if (Data[0].Length != 0)
                ClassID = new Guid(Data[0]);

            System.Guid? CategoryID = null;
            if (Data[0].Length != 0)
                CategoryID = new Guid(Data[0]);



            System.Decimal? TotalDebit = null;
            if (Data[0].Length != 0)
                TotalDebit = Convert.ToDecimal(Data[0]);



            System.Decimal? TotalCredit = null;
            if (Data[0].Length != 0)
                TotalCredit = Convert.ToDecimal(Data[0]);



            System.Decimal? ValueDiff = null;
            if (Data[0].Length != 0)
                ValueDiff = Convert.ToDecimal(Data[0]);

            System.Boolean? IsClosed = null;
            if (Data[0].Length != 0)
                IsClosed = Convert.ToBoolean(Data[0]);

            System.Guid? VersionAccountantQID = null;
            if (Data[0].Length != 0)
                VersionAccountantQID = new Guid(Data[0]);

            System.Boolean? IsTemplate = null;
            if (Data[0].Length != 0)
                IsTemplate = Convert.ToBoolean(Data[0]);

            System.Boolean? IsDeleted = null;
            if (Data[0].Length != 0)
                IsDeleted = Convert.ToBoolean(Data[0]);


            System.Guid? iAccountQID = null;

            System.String iModify = null;
            if (Data[3].Length != 0)
                iModify = Data[3];

            System.DateTime? iModifyTime = null;
            if (Data[3].Length != 0)
                iModifyTime = Convert.ToDateTime(Data[3]);

            System.String iModifySystem = null;
            if (Data[3].Length != 0)
                iModifySystem = Data[3];

            System.String iModifyDevice = null;
            if (Data[3].Length != 0)
                iModifyDevice = Data[3];

            System.String iUser = UserName;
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
            iAccountQID = (Guid)iAcc["iQID"];
            #endregion

            iCore.GLD.iGld_Entry_Versions Entry_Versions = new iCore.GLD.iGld_Entry_Versions(Hallmark);

            try
            {
                Entry_Versions.iGld_Entry_Versions_Sp_Upd(
                    iSession,
             iLang,
             ref iProcess,
             ChartQID,
             ChartQIDOld,
             EntryQID,
             EntryQIDOld,
             VersionID,
             VersionIDOld,
             YearQID,
             PeriodQID,
             iUID,
             Date,
             Description,
             SystemDescription,
             AccountantQID,
             ByAccountantQID,
             IsConfirmed,
             CurrencyQID,
             AccountQID,
             AnalyticalQID,
             AUnitQID,
             BankAccountQID,
             ClassID,
             CategoryID,
             TotalDebit,
             TotalCredit,
             ValueDiff,
             IsClosed,
             VersionAccountantQID,
             IsTemplate,
             IsDeleted,
             iAccountQID,
             iModify,
             iModifyTime,
             iModifySystem,
             iModifyDevice,
             iUser,
            ref iMessage,
            ref iMessageText); ;
                iMessageText = "Number of effected rows is " + Entry_Versions.Rows.Count.ToString();
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }


            JavaScriptSerializer Js = new JavaScriptSerializer();
            List<Dictionary<string, string>> rows = new List<Dictionary<string, string>>();
            Dictionary<string, string> row;


            foreach (System.Data.DataRow dr in Entry_Versions.Rows)
            {
                row = new Dictionary<string, string>();

                foreach (System.Data.DataColumn dc in Entry_Versions.Columns)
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
        public string iGld_Entry_Versions_Del(string[] Credential, string[] Data)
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

            System.Guid? iSession = null;
            System.String iLang = this.LanguageCode;
            System.Int32? iProcess = null;

            System.Guid? ChartQID = null;
            if (Data[3].Length != 0)
                ChartQID = new Guid(Data[3]);

            System.Guid? EntryQID = null;
            if (Data[3].Length != 0)
                EntryQID = new Guid(Data[3]);

            System.Int16? VersionID = null;
            if (Data[3].Length != 0)
                VersionID = Convert.ToInt16(Data[3]);

            System.String iUser = null;
            System.Int32? iMessage = null;
            System.String iMessageText = null;

            System.Boolean? iDeleteRelatedData = null;
            if (Data[4].Length != 0)
                iDeleteRelatedData = Convert.ToBoolean(Data[4]);

            System.Int32? iReference = null;
            if (Data[5].Length != 0)
                iReference = Convert.ToInt32(Data[5]);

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

            iCore.GLD.iGld_Entry_Versions Entry_Versions = new iCore.GLD.iGld_Entry_Versions(Hallmark);

            try
            {
                Entry_Versions.iGld_Entry_Versions_Sp_Del(
            iSession,
            iLang,
            ref iProcess,
            ChartQID,
            EntryQID,
            VersionID,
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


            foreach (System.Data.DataRow dr in Entry_Versions.Rows)
            {
                row = new Dictionary<string, string>();

                foreach (System.Data.DataColumn dc in Entry_Versions.Columns)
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


        string Get_iGld_Entry_Versions_Qry(System.Guid? ChartQID, System.Guid? AccountQID, System.Guid? TargetAccountQID)
        {
            string result = "";

            languages.ReadCookies(out this.LanguageCode, out this.LanguageDirection);


            #region Paramater
            System.Int32 iAffectedRowsNo = 0;
            System.Guid? iSession = null;
            System.String iLang = this.LanguageCode;
            System.Int32? iProcess = null;
            //System.Guid? ChartQID = null;
            System.Guid? EntryQID = null;
            System.Int16? VersionID = null;
            System.Guid? CurrencyQID = null;
            //System.Guid? AccountQID = null;
            System.Guid? AnalyticalQID = null;
            System.Guid? AUnitQID = null;
            System.Guid? iAccountQID = null;
            System.String iUser = HttpContext.Current.User.Identity.Name;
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

            iCore.GLD.iGld_Entry_Versions Entry_Versions = new iCore.GLD.iGld_Entry_Versions(Hallmark);

            Entry_Versions.iGld_Entry_Versions_Sp_Qry(

             ref iAffectedRowsNo,
             iSession,
             iLang,
             ref iProcess,
             ChartQID,
             EntryQID,
              VersionID,
             CurrencyQID,
             AccountQID,
             AnalyticalQID,
             AUnitQID,
             iAccountQID,
             iUser,
             ref iMessage,
             ref iMessageText,
             Top,
             Where,
             Keyword,
             Order);
            JavaScriptSerializer Js = new JavaScriptSerializer();
            List<Dictionary<string, string>> rows = new List<Dictionary<string, string>>();
            Dictionary<string, string> row;


            foreach (System.Data.DataRow dr in Entry_Versions.Rows)
            {
                row = new Dictionary<string, string>();

                foreach (System.Data.DataColumn dc in Entry_Versions.Columns)
                {
                    row.Add(dc.ColumnName, dr[dc.ColumnName].ToString());
                }

                rows.Add(row);
            }
            result += Js.Serialize(rows);
            return result;
        }

    }
}
