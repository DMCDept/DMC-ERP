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
    public class Entry_Details : System.Web.Services.WebService
    {
        string LanguageCode = "en-us";
        string LanguageDirection = "ltr";
        string Hallmark = DMC_System.Properties.Settings.Default.Hallmark;
        iCore.Settings.Languages languages;

        public Entry_Details()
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
            //UserName = low.Decrypt(UserName);
            #endregion


            languages.ReadCookies(out this.LanguageCode, out this.LanguageDirection);

            #region Paramater
            System.Guid? ChartQID = null;
            if (Data[0].Length != 0)
                ChartQID = new Guid(Data[0]);

            System.Guid? EntryQID = null;
            if (Data[0].Length != 0)
                EntryQID = new Guid(Data[0]);

            System.Int32? DetailID = null;
            if (Data[0].Length != 0)
                DetailID = Convert.ToInt32(Data[0]);

            System.Guid? YearQID = null;
            if (Data[0].Length != 0)
                YearQID = new Guid(Data[0]);

            System.Guid? PeriodQID = null;
            if (Data[0].Length != 0)
                PeriodQID = new Guid(Data[0]);

            System.Guid? AccountQID = null;
            if (Data[1].Length != 0)
                AccountQID = new Guid(Data[1]);

            System.Guid? CurrencyQID = null;
            if (Data[1].Length != 0)
                CurrencyQID = new Guid(Data[1]);

            System.Guid? AnalyticalQID = null;
            if (Data[2].Length != 0)
                AnalyticalQID = new Guid(Data[2]);

            System.Guid? AUnitQID = null;
            if (Data[3].Length != 0)
                AUnitQID = new Guid(Data[3]);

            System.Int32? SourceDetailID = null;
            if (Data[3].Length != 0)
                SourceDetailID = Convert.ToInt32(Data[3]);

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

            iCore.GLD.iGld_Entry_Details Entry_Details = new iCore.GLD.iGld_Entry_Details(Hallmark);
            
            string iMessageText = "";
            System.Data.DataTable dataTable = null;

            try
            {
                dataTable = Entry_Details.GetOrigin(
                    ChartQID,
                    EntryQID,
                    DetailID,
                    YearQID,
                    PeriodQID,
                    AccountQID,
                    CurrencyQID,
                    AnalyticalQID,
                    AUnitQID,
                    SourceDetailID,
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
                    object data = dr[dc.ColumnName];
                    string datastring = "";

                    if (dc.ColumnName.Contains("Value") || dc.ColumnName.Contains("Total"))
                    {
                        iCode.FormatDataType formatDataType = new iCode.FormatDataType(dc);
                        datastring = formatDataType.GetDecimalValue(data, 2);
                    }
                    else if (dc.ColumnName == "Date")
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



            result = "{\"iClass\":\"Success\", \"iMessage\":\"" + iMessageText + "\",\n";
            result += "\"iData\":";
            result += Js.Serialize(rows);
            result += "\n}";

            return result;
        }

        bool Accept(string name)
        {
            bool result = false;
            switch (name)
            {
                case "ChartQID": result = true; break;
                case "EntryQID": result = true; break;
                case "DetailID": result = true; break;
                case "YearQID": result = true; break;
                case "EntryUID": result = true; break;
                case "PeriodQID": result = true; break;
                case "Sort": result = true; break;
                case "AccountantQID": result = true; break;
                case "Impact": result = true; break;
                case "AccountQID": result = true; break;
                case "Value": result = true; break;
                case "LocalValue": result = true; break;
                case "ImpactValue": result = true; break;
                case "ImpactLocalValue": result = true; break;
                case "CurrencyQID": result = true; break;
                case "Exchange": result = true; break;
                case "ExchangeValue": result = true; break;
                case "AnalyticalQID": result = true; break;
                case "AUnitQID": result = true; break;
                case "BankAccountQID": result = true; break;
                case "Balance": result = true; break;
                case "BalanceImpact": result = true; break;
                case "LocalBalance": result = true; break;
                case "LocalBalanceImpact": result = true; break;
                case "ValuePCT": result = true; break;
                case "Date": result = true; break;
                case "Description": result = true; break;
                case "SystemDescription": result = true; break;
                case "SourceDetailID": result = true; break;
                case "ReferanceID": result = true; break;

                   
                //case "iAccountQID": result = true; break;
                //case "iEntry": result = true; break;
                //case "iEntryTime": result = true; break;
                //case "iEntrySystem": result = true; break;
                //case "iEntryDevice": result = true; break;
                //case "iModify": result = true; break;
                //case "iModifyTime": result = true; break;
                //case "iModifySystem": result = true; break;
                //case "iModifyDevice": result = true; break;
                //case "iLangImpact": result = true; break;
                //case "iLangBalanceImpact": result = true; break;
                //case "iLangLocalBalanceImpact": result = true; break;
                //case "iLangDescription": result = true; break;
                //case "iLangSystemDescription": result = true; break;
                //case "ChartQID_Name": result = true; break;
                //case "iLangChartQID_Name": result = true; break;
                //case "YearQID_Name": result = true; break;
                //case "iLangYearQID_Name": result = true; break;
                //case "PeriodQID_Name": result = true; break;
                //case "iLangPeriodQID_Name": result = true; break;
                case "AccountQID_iUID": result = true; break;
                case "AccountQID_Name": result = true; break;
                //case "iLangAccountQID_Name": result = true; break;
                case "EntryQID_iUID": result = true; break;
                case "EntryQID_Description": result = true; break;
                //case "iLangEntryQID_Description": result = true; break;
                //case "EntryQID_SystemDescription": result = true; break;
                //case "iLangEntryQID_SystemDescription": result = true; break;
                case "CurrencyQID_Name": result = true; break;
                //case "iLangCurrencyQID_Name": result = true; break;
                case "AnalyticalQID_Name": result = true; break;
                //case "iLangAnalyticalQID_Name": result = true; break;
                case "AUnitQID_Name": result = true; break;
                //case "iLangAUnitQID_Name": result = true; break;
                //case "iAccountQID_Name": result = true; break;
                //case "iLangiAccountQID_Name": result = true; break;
                //case "SourceDetailID_Description": result = true; break;
                //case "iLangSourceDetailID_Description": result = true; break;
                case "DebitValue": result = true; break;
                case "CreditValue": result = true; break;
                case "DebitLocalValue": result = true; break;
                case "CreditLocalValue": result = true; break;
                case "DebitBalance": result = true; break;
                case "CreditBalance": result = true; break;
                case "DebitLocalBalance": result = true; break;
                case "CreditLocalBalance": result = true; break;
                case "CraidetValue": result = true; break;
                case "CraidetLocalValue": result = true; break;
                case "CraidetBalance": result = true; break;
                case "CraidetLocalBalance": result = true; break;
                case "TextAmount": result = true; break;
                default: result = false; break;



                
                
            }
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
            //UserName = low.Decrypt(UserName);
            #endregion


            languages.ReadCookies(out this.LanguageCode, out this.LanguageDirection);

            #region Paramater
            System.Guid? ChartQID = null;
            if (Data[0].Length != 0)
                ChartQID = new Guid(Data[0]);

            System.Guid? EntryQID = null;
            if (Data[0].Length != 0)
                EntryQID = new Guid(Data[0]);

            System.Int32? DetailID = null;
            if (Data[0].Length != 0)
                DetailID = Convert.ToInt32(Data[0]);

            System.Guid? YearQID = null;
            if (Data[0].Length != 0)
                YearQID = new Guid(Data[0]);

            System.Guid? PeriodQID = null;
            if (Data[0].Length != 0)
                PeriodQID = new Guid(Data[0]);

            System.Guid? AccountQID = null;
            if (Data[1].Length != 0)
                AccountQID = new Guid(Data[1]);

            System.Guid? CurrencyQID = null;
            if (Data[1].Length != 0)
                CurrencyQID = new Guid(Data[1]);

            System.Guid? AnalyticalQID = null;
            if (Data[2].Length != 0)
                AnalyticalQID = new Guid(Data[2]);

            System.Guid? AUnitQID = null;
            if (Data[3].Length != 0)
                AUnitQID = new Guid(Data[3]);

            System.Int32? SourceDetailID = null;
            if (Data[3].Length != 0)
                SourceDetailID = Convert.ToInt32(Data[3]);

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

            iCore.GLD.iGld_Entry_Details Entry_Details = new iCore.GLD.iGld_Entry_Details(Hallmark);

            string iMessageText = "";
            //System.Data.DataTable dataTable = null;

            try
            {
                 Entry_Details.GetView(
                    ChartQID,
                    EntryQID,
                    DetailID,
                    YearQID,
                    PeriodQID,
                    AccountQID,
                    CurrencyQID,
                    AnalyticalQID,
                    AUnitQID,
                    SourceDetailID,
                    iAccountQID);
                iMessageText = "Number of effected rows is " + Entry_Details.Rows.Count.ToString();
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }


            JavaScriptSerializer Js = new JavaScriptSerializer();
            List<Dictionary<string, string>> rows = new List<Dictionary<string, string>>();
            Dictionary<string, string> row;


            foreach (System.Data.DataRow dr in Entry_Details.Rows)
            {
                row = new Dictionary<string, string>();

                foreach (System.Data.DataColumn dc in Entry_Details.Columns)
                {
                    if (!Accept(dc.ColumnName))
                        continue;
                    object data = dr[dc.ColumnName];
                    string datastring = "";

                    if (dc.ColumnName.Contains("Value") || dc.ColumnName.Contains("Total"))
                    {
                        iCode.FormatDataType formatDataType = new iCode.FormatDataType(dc);
                        datastring = formatDataType.GetDecimalValue(data, 2);
                    }
                    else if (dc.ColumnName == "Date")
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



            result = "{\"iClass\":\"Success\", \"iMessage\":\"" + iMessageText + "\",\n";
            result += "\"iData\":";
            result += Js.Serialize(rows);
            result += "\n}";

            return result;
        }


        [WebMethod(EnableSession = true)]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string iGld_Entry_Details_Qry(string[] Credential, string[] Data)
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

            System.Guid? ChartQID = null;
            if (Data[0] != null && Data[0].Length != 0)
                ChartQID = new Guid(Data[0]);


            System.Guid? EntryQID = null;
            if (Data[1] != null && Data[1].Length != 0)
                EntryQID = new Guid(Data[1]);

            System.Int32? DetailID = null;
            if (Data[2] != null && Data[2].Length != 0)
                DetailID = Convert.ToInt32(Data[2]);

            System.Guid? YearQID = null;
            if (Data[3] != null && Data[3].Length != 0)
                YearQID = new Guid(Data[3]);

            System.Guid? PeriodQID = null;
            if (Data[4] != null && Data[4].Length != 0)
                PeriodQID = new Guid(Data[4]);

            System.Guid? CurrencyQID = null;
            if (Data[5] != null && Data[5].Length != 0)
                CurrencyQID = new Guid(Data[5]);

            System.Guid? AccountQID = null;
            if (Data[6] != null && Data[6].Length != 0)
                AccountQID = new Guid(Data[6]);

            System.Guid? AnalyticalQID = null;
            if (Data[7] != null && Data[7].Length != 0)
                AnalyticalQID = new Guid(Data[7]);

            System.Guid? AUnitQID = null;
            if (Data[8] != null && Data[8].Length != 0)
                AUnitQID = new Guid(Data[8]);

            System.Int32? SourceDetailID = null;
            if (Data[9] != null && Data[9].Length != 0)
                SourceDetailID = Convert.ToInt32(Data[9]);

            System.Guid? iAccountQID = null;
            System.String iUser = UserName;
            System.Int32? iMessage = null;
            System.String iMessageText = null;


            System.String Top = null;
            if (Data[10] != null && Data[10].Length != 0)
                Top = Data[10];

            System.String Where = null;
            if (Data[11] != null && Data[11].Length != 0)
                Where = Data[11];


            System.String Keyword = null;
            if (Data[12] != null && Data[12].Length != 0)
                Keyword = Data[12];


            System.String Order = null;
            if (Data[13] != null && Data[13].Length != 0)
                Order = Data[13];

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

            iCore.GLD.iGld_Entry_Details Entry_Details = new iCore.GLD.iGld_Entry_Details(Hallmark);

            try
            {
                Entry_Details.iGld_Entry_Details_Sp_Qry(
             ref iAffectedRowsNo,
             iSession,
             iLang,
             ref iProcess,
             ChartQID,
             EntryQID,
             DetailID,
             YearQID,
             PeriodQID,
             AccountQID,
             CurrencyQID,
             AnalyticalQID,
             AUnitQID,
             SourceDetailID,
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
            Js.MaxJsonLength = Int32.MaxValue;
            List<Dictionary<string, string>> rows = new List<Dictionary<string, string>>();
            Dictionary<string, string> row;


            foreach (System.Data.DataRow dr in Entry_Details.Rows)
            {
                row = new Dictionary<string, string>();
                byte Dec = 2;

                foreach (System.Data.DataColumn dc in Entry_Details.Columns)
                {
                    if (!Accept(dc.ColumnName))
                        continue;

                    object data = dr[dc.ColumnName];
                    string datastring = "";

                    if (dc.ColumnName == "BalanceImpact" || dc.ColumnName == "LocalBalanceImpact" || dc.ColumnName == "Impact")
                    {
                        datastring = data.ToString();
                    }
                    else if (
                        dc.ColumnName.Contains("Value") ||
                        dc.ColumnName == "Balance" || 
                        dc.ColumnName.Contains("ImpactValue") ||
                        dc.ColumnName.Contains("ImpactLocalValue") || 
                        dc.ColumnName.Contains("ExchangeValue") || 
                        dc.ColumnName.Contains("DebitValue") ||
                        dc.ColumnName.Contains("CreditValue") ||
                        dc.ColumnName.Contains("DebitBalance") ||
                        dc.ColumnName.Contains("CreditBalance") ||
                        dc.ColumnName == "LocalBalance")
                    {
                        iCode.FormatDataType formatDataType = new iCode.FormatDataType(dc);
                        datastring = formatDataType.GetDecimalValue(data, Dec);
                    }
                    else if (dc.ColumnName == "DateTime")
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



            result = "{\"iClass\":\"Success\", \"iMessage\":\"" + iMessageText + "\",\n";
            result += "\"iData\":";
            result += Js.Serialize(rows);
            result += "\n}";

            return result;
        }

        [WebMethod(EnableSession = true)]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string iGld_Entry_Details_Closed_Qry(string[] Credential, string[] Data)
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

            System.Guid? ChartQID = null;
            if (Data[0] != null && Data[0].Length != 0)
                ChartQID = new Guid(Data[0]);


            System.Guid? EntryQID = null;
            if (Data[1] != null && Data[1].Length != 0)
                EntryQID = new Guid(Data[1]);

            System.Int32? DetailID = null;
            if (Data[2] != null && Data[2].Length != 0)
                DetailID = Convert.ToInt32(Data[2]);

            System.Guid? YearQID = null;
            if (Data[3] != null && Data[3].Length != 0)
                YearQID = new Guid(Data[3]);

            System.Guid? PeriodQID = null;
            if (Data[4] != null && Data[4].Length != 0)
                PeriodQID = new Guid(Data[4]);

            System.Guid? CurrencyQID = null;
            if (Data[5] != null && Data[5].Length != 0)
                CurrencyQID = new Guid(Data[5]);

            System.Guid? AccountQID = null;
            if (Data[6] != null && Data[6].Length != 0)
                AccountQID = new Guid(Data[6]);

            System.Guid? AnalyticalQID = null;
            if (Data[7] != null && Data[7].Length != 0)
                AnalyticalQID = new Guid(Data[7]);

            System.Guid? AUnitQID = null;
            if (Data[8] != null && Data[8].Length != 0)
                AUnitQID = new Guid(Data[8]);

            System.Int32? SourceDetailID = null;
            if (Data[9] != null && Data[9].Length != 0)
                SourceDetailID = Convert.ToInt32(Data[9]);

            System.Guid? iAccountQID = null;
            System.String iUser = UserName;
            System.Int32? iMessage = null;
            System.String iMessageText = null;


            System.String Top = null;
            if (Data[10] != null && Data[10].Length != 0)
                Top = Data[10];

            System.String Where = null;
            if (Data[11] != null && Data[11].Length != 0)
                Where = Data[11];


            System.String Keyword = null;
            if (Data[12] != null && Data[12].Length != 0)
                Keyword = Data[12];


            System.String Order = null;
            if (Data[13] != null && Data[13].Length != 0)
                Order = Data[13];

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

            iCore.GLD.iGld_Entry_Details Entry_Details = new iCore.GLD.iGld_Entry_Details(Hallmark);

            try
            {
                Entry_Details.iGld_Entry_Details_Sp_Closed_Qry (
             ref iAffectedRowsNo,
             iSession,
             iLang,
             ref iProcess,
             ChartQID,
             EntryQID,
             DetailID,
             YearQID,
             PeriodQID,
             AccountQID,
             CurrencyQID,
             AnalyticalQID,
             AUnitQID,
             SourceDetailID,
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
            Js.MaxJsonLength = Int32.MaxValue;
            List<Dictionary<string, string>> rows = new List<Dictionary<string, string>>();
            Dictionary<string, string> row;


            foreach (System.Data.DataRow dr in Entry_Details.Rows)
            {
                row = new Dictionary<string, string>();
                byte Dec = 2;

                foreach (System.Data.DataColumn dc in Entry_Details.Columns)
                {
                    if (!Accept(dc.ColumnName))
                        continue;

                    object data = dr[dc.ColumnName];
                    string datastring = "";

                    if (dc.ColumnName == "BalanceImpact" || dc.ColumnName == "LocalBalanceImpact" || dc.ColumnName == "Impact")
                    {
                        datastring = data.ToString();
                    }
                    else if (
                        dc.ColumnName.Contains("Value") ||
                        dc.ColumnName == "Balance" ||
                        dc.ColumnName.Contains("ImpactValue") ||
                        dc.ColumnName.Contains("ImpactLocalValue") ||
                        dc.ColumnName.Contains("ExchangeValue") ||
                        dc.ColumnName.Contains("DebitValue") ||
                        dc.ColumnName.Contains("CreditValue") ||
                        dc.ColumnName.Contains("DebitBalance") ||
                        dc.ColumnName.Contains("CreditBalance") ||
                        dc.ColumnName == "LocalBalance")
                    {
                        iCode.FormatDataType formatDataType = new iCode.FormatDataType(dc);
                        datastring = formatDataType.GetDecimalValue(data, Dec);
                    }
                    else if (dc.ColumnName == "DateTime")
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



            result = "{\"iClass\":\"Success\", \"iMessage\":\"" + iMessageText + "\",\n";
            result += "\"iData\":";
            result += Js.Serialize(rows);
            result += "\n}";

            return result;
        }


        [WebMethod(EnableSession = true)]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string iGld_Entry_Details_Qry_Count(string[] Credential, string[] Data)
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

            System.Guid? ChartQID = null;
            if (Data[0].Length != 0)
                ChartQID = new Guid(Data[0]);

            System.Guid? EntryQID = null;
            if (Data[3].Length != 0)
                EntryQID = new Guid(Data[3]);

            System.Int32? DetailID = null;
            if (Data[3].Length != 0)
                DetailID = Convert.ToInt32(Data[3]);

            System.Guid? YearQID = null;
            if (Data[3].Length != 0)
                YearQID = new Guid(Data[3]);

            System.Guid? PeriodQID = null;
            if (Data[3].Length != 0)
                PeriodQID = new Guid(Data[3]);

            System.Guid? AccountQID = null;
            if (Data[3].Length != 0)
                AccountQID = new Guid(Data[3]);

            System.Guid? CurrencyQID = null;
            if (Data[3].Length != 0)
                CurrencyQID = new Guid(Data[3]);

            System.Guid? AnalyticalQID = null;
            if (Data[3].Length != 0)
                AnalyticalQID = new Guid(Data[3]);

            System.Guid? AUnitQID = null;
            if (Data[3].Length != 0)
                AUnitQID = new Guid(Data[3]);

            System.Int32? SourceDetailID = null;
            if (Data[3].Length != 0)
                SourceDetailID = Convert.ToInt32(Data[3]);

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

            iCore.GLD.iGld_Entry_Details Entry_Details = new iCore.GLD.iGld_Entry_Details(Hallmark);

            try
            {
                Entry_Details.iGld_Entry_Details_Sp_Qry_Count(
             ref iAffectedRowsNo,
             iSession,
             iLang,
             ref iProcess,
             ChartQID,
             EntryQID,
             DetailID,
             YearQID,
             PeriodQID,
             AccountQID,
             CurrencyQID,
             AnalyticalQID,
             AUnitQID,
             SourceDetailID,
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
        public string iGld_Entry_Details_Ins(string[] Credential, string[] Data)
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
            //System.Int32 iAffectedRowsNo = 0;
            System.Guid? iSession = null;
            System.String iLang = this.LanguageCode;
            System.Int32? iProcess = null;

            System.Guid? ChartQID = null;
            if (Data[0] != null && Data[0].Length != 0)
                ChartQID = new Guid(Data[0]);

            System.Guid? EntryQID = null;
            if (Data[1] != null && Data[1].Length != 0)
                EntryQID = new Guid(Data[1]);

            System.Int32? DetailID = null;
            if (Data[2] != null && Data[2].Length != 0)
                DetailID = Convert.ToInt32(Data[2]);

            System.Guid? YearQID = null;
            if (Data[3] != null && Data[3].Length != 0)
                YearQID = new Guid(Data[3]);

            System.Guid? PeriodQID = null;
            if (Data[4] != null && Data[4].Length != 0)
                PeriodQID = new Guid(Data[4]);

            System.Int32? Sort = null;
            if (Data[5] != null && Data[5].Length != 0)
                Sort = Convert.ToInt32(Data[5]);

            System.Guid? AccountantQID = null;
            if (Data[6] != null && Data[6].Length != 0)
                AccountantQID = new Guid(Data[6]);

            System.String Impact = null;
            if (Data[7] != null && Data[7].Length != 0)
                Impact = Data[7];

            System.Guid? AccountQID = null;
            if (Data[8] != null && Data[8].Length != 0)
                AccountQID = new Guid(Data[8]);

            System.Decimal? Value = null;
            if (Data[9] != null && Data[9].Length != 0)
                Value = Convert.ToDecimal(Data[9]);

            System.Decimal? LocalValue = null;
            if (Data[10] != null && Data[10].Length != 0)
                LocalValue = Convert.ToDecimal(Data[10]);

            System.Decimal? ImpactValue = null;
            if (Data[11] != null && Data[11].Length != 0)
                ImpactValue = Convert.ToDecimal(Data[11]);

            System.Decimal? ImpactLocalValue = null;
            if (Data[12] != null && Data[12].Length != 0)
                ImpactLocalValue = Convert.ToDecimal(Data[12]);

            System.Guid? CurrencyQID = null;
            if (Data[13] != null && Data[13].Length != 0)
                CurrencyQID = new Guid(Data[13]);

            System.Byte? Exchange = null;
            if (Data[14] != null && Data[14].Length != 0)
                Exchange = Convert.ToByte(Data[14]);

            System.Decimal? ExchangeValue = null;
            if (Data[15] != null && Data[15].Length != 0)
                ExchangeValue = Convert.ToDecimal(Data[15]);

            System.Guid? AnalyticalQID = null;
            if (Data[16] != null && Data[16].Length != 0)
                AnalyticalQID = new Guid(Data[16]);

            System.Guid? AUnitQID = null;
            if (Data[17] != null && Data[17].Length != 0)
                AUnitQID = new Guid(Data[17]);

            System.Guid? BankAccountQID = null;
            if (Data[18] != null && Data[18].Length != 0)
                BankAccountQID = new Guid(Data[18]);

            System.Decimal? Balance = null;
            if (Data[19] != null && Data[19].Length != 0)
                Balance = Convert.ToDecimal(Data[19]);

            System.String BalanceImpact = null;
            if (Data[20] != null && Data[20].Length != 0)
                BalanceImpact = Data[20];

            System.Decimal? LocalBalance = null;
            if (Data[21] != null && Data[21].Length != 0)
                LocalBalance = Convert.ToDecimal(Data[21]);

            System.String LocalBalanceImpact = null;
            if (Data[22] != null && Data[22].Length != 0)
                LocalBalanceImpact = Data[22];

            System.Decimal? ValuePCT = null;
            if (Data[23] != null && Data[23].Length != 0)
                ValuePCT = Convert.ToDecimal(Data[23]);

            System.DateTime? Date = null;
            if (Data[24] != null && Data[24].Length != 0)
                Date = Convert.ToDateTime(Data[24]);

            System.String Description = null;
            if (Data[25] != null && Data[25].Length != 0)
                Description = Data[25];

            System.String SystemDescription = null;
            if (Data[26] != null && Data[26].Length != 0)
                SystemDescription = Data[26];

            System.Int32? SourceDetailID = null;
            if (Data[27] != null && Data[27].Length != 0)
                SourceDetailID = Convert.ToInt32(Data[27]);           


            System.Guid? iAccountQID = null;

            

            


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

            iCore.GLD.iGld_Entry_Details Entry_Details = new iCore.GLD.iGld_Entry_Details(Hallmark);

            System.String iEntry = UserName;
            System.DateTime? iEntryTime = DateTime.Now;
            System.String iEntrySystem = "DMS-iGld-Entry-Details";
            System.String iEntryDevice = HttpContext.Current.Request.ServerVariables["REMOTE_HOST"];

            try
            {
                Entry_Details.iGld_Entry_Details_Sp_Ins(
             iSession,
             iLang,
             ref iProcess,
             ChartQID,
             EntryQID,
             DetailID,
             YearQID,
             PeriodQID,
             Sort,
             AccountantQID,
             Impact,
             AccountQID,
             Value,
             0,
             0,
             0,
             CurrencyQID,
             null,
             ExchangeValue,
             AnalyticalQID,
             AUnitQID,
             BankAccountQID,
             0,
             BalanceImpact,
             0,
             LocalBalanceImpact,
             ValuePCT,
             Date,
             Description,
             SystemDescription,
             SourceDetailID,
             iAccountQID,
             iEntry,
             iEntryTime,
             iEntrySystem,
             iEntryDevice,
             iUser,
            ref iMessage,
            ref iMessageText);
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }
            if(iMessageText==null)
            {
                iMessageText = "Number of effected rows is " + Entry_Details.Rows.Count.ToString();
            }

            result = "{\"iClass\":\"Success\", \"iMessage\":\"" + iMessageText + "\",\n";
            result += "\"iData\":";
            result += Get_iGld_Entry_Details_Qry(ChartQID, EntryQID, DetailID);
            result += "\n}";

            return result;
        }

        [WebMethod(EnableSession = true)]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string iGld_Entry_DetailsRegister_Ins(string[] Credential, string[] Data)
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
            //System.Int32 iAffectedRowsNo = 0;
            System.Guid? iSession = null;
            System.String iLang = this.LanguageCode;
            System.Int32? iProcess = null;

            System.Guid? ChartQID = null;
            if (Data[0].Length != 0)
                ChartQID = new Guid(Data[0]);

            System.Guid? EntryQID = null;
            if (Data[1].Length != 0)
                EntryQID = new Guid(Data[1]);

            System.Int32? DetailID = null;
            if (Data[2].Length != 0)
                DetailID = Convert.ToInt32(Data[2]);

            System.Guid? YearQID = null;
            if (Data[3].Length != 0)
                YearQID = new Guid(Data[3]);

            System.Guid? PeriodQID = null;
            if (Data[4].Length != 0)
                PeriodQID = new Guid(Data[4]);

            System.Int32? Sort = null;
            if (Data[5].Length != 0)
                Sort = Convert.ToInt32(Data[5]);

            System.Guid? AccountantQID = null;
            if (Data[6].Length != 0)
                AccountantQID = new Guid(Data[6]);

            System.String Impact = null;
            if (Data[7].Length != 0)
                Impact = Data[7];

            System.Guid? AccountQID = null;
            if (Data[8].Length != 0)
                AccountQID = new Guid(Data[8]);

            System.Decimal? Value = null;
            if (Data[9].Length != 0)
                Value = Convert.ToDecimal(Data[9]);

            System.Decimal? LocalValue = null;
            if (Data[10].Length != 0)
                LocalValue = Convert.ToDecimal(Data[10]);

            System.Decimal? ImpactValue = null;
            if (Data[11].Length != 0)
                ImpactValue = Convert.ToDecimal(Data[11]);

            System.Decimal? ImpactLocalValue = null;
            if (Data[12].Length != 0)
                ImpactLocalValue = Convert.ToDecimal(Data[12]);

            System.Guid? CurrencyQID = null;
            if (Data[13] != null && Data[13].Length != 0)
                CurrencyQID = new Guid(Data[13]);

            System.Byte? Exchange = null;
            if (Data[14].Length != 0)
                Exchange = Convert.ToByte(Data[14]);

            System.Decimal? ExchangeValue = null;
            if (Data[15].Length != 0)
                ExchangeValue = Convert.ToDecimal(Data[15]);

            System.Guid? AnalyticalQID = null;
            if (Data[16].Length != 0)
                AnalyticalQID = new Guid(Data[16]);

            System.Guid? AUnitQID = null;
            if (Data[17].Length != 0)
                AUnitQID = new Guid(Data[17]);

            System.Guid? BankAccountQID = null;
            if (Data[18].Length != 0)
                BankAccountQID = new Guid(Data[18]);

            System.Decimal? Balance = null;
            if (Data[19].Length != 0)
                Balance = Convert.ToDecimal(Data[19]);

            System.String BalanceImpact = null;
            if (Data[20].Length != 0)
                BalanceImpact = Data[20];

            System.Decimal? LocalBalance = null;
            if (Data[21].Length != 0)
                LocalBalance = Convert.ToDecimal(Data[21]);

            System.String LocalBalanceImpact = null;
            if (Data[22].Length != 0)
                LocalBalanceImpact = Data[22];

            System.Decimal? ValuePCT = null;
            if (Data[23].Length != 0)
                ValuePCT = Convert.ToDecimal(Data[23]);

            //System.DateTime? Date = null;
            //if (Data[24].Length != 0)
            //{
            //    string[] dt = (Data[24].Split('/'));
            //    int m = Convert.ToInt32(dt[0]);
            //    int d = Convert.ToInt32(dt[1]);
            //    int y = Convert.ToInt32(dt[2]);
            //    Date = new DateTime(y, m, d);
            //}
            //System.DateTime? Date = null;
            //if (Data[24].Length != 0)
            //    Date = Convert.ToDateTime(Data[24]);

            System.String Description = null;
            if (Data[24].Length != 0)
                Description = Data[24];

            System.String SystemDescription = null;
            if (Data[25].Length != 0)
                SystemDescription = Data[25];

            System.Int32? SourceDetailID = null;
            if (Data[26].Length != 0)
                SourceDetailID = Convert.ToInt32(Data[26]);
            System.Guid? iAccountQID = null;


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

            iCore.GLD.iGld_Entry_Details Entry_Details = new iCore.GLD.iGld_Entry_Details(Hallmark);

            System.String iEntry = UserName;
            System.DateTime? iEntryTime = DateTime.Now;
            System.String iEntrySystem = "DMS-iGld-Entry-Details-Register";
            System.String iEntryDevice = HttpContext.Current.Request.ServerVariables["REMOTE_HOST"];

            try
            {
                Entry_Details.iGld_Entry_Details_Sp_Ins(
             iSession,
             iLang,
             ref iProcess,
             ChartQID,
             EntryQID,
             DetailID,
             YearQID,
             PeriodQID,
             Sort,
             AccountantQID,
             Impact,
             AccountQID,
             Value,
             0,
             0,
             0,
             CurrencyQID,
             null,
             ExchangeValue,
             AnalyticalQID,
             AUnitQID,
             BankAccountQID,
             0,
             BalanceImpact,
             0,
             LocalBalanceImpact,
             ValuePCT,
             DateTime.Now,
             Description,
             SystemDescription,
             SourceDetailID,
             iAccountQID,
             iEntry,
             iEntryTime,
             iEntrySystem,
             iEntryDevice,
             iUser,
            ref iMessage,
            ref iMessageText);
                iMessageText = "Number of effected rows is " + Entry_Details.Rows.Count.ToString();
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }

            
            

            result = "{\"iClass\":\"Success\", \"iMessage\":\"" + iMessageText;

            if (EntryQID != null)
            {
                result += "\",\n\"iData\":";
                result += Get_iGld_Entry_Details_Qry(ChartQID, EntryQID, DetailID);
            }

        result += "\n}";

            return result;
        }

        [WebMethod(EnableSession = true)]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string iGld_Entry_Details_Upd(string[] Credential, string[] Data)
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

            System.Guid? ChartQID = null;
            if (Data[0] != null && Data[0].Length != 0)
                ChartQID = new Guid(Data[0]);

            System.Guid? ChartQIDOld = null;
            if (Data[1] != null && Data[1].Length != 0)
                ChartQIDOld = new Guid(Data[1]);

            System.Guid? EntryQID = null;
            if (Data[2] != null && Data[2].Length != 0)
                EntryQID = new Guid(Data[2]);

            System.Guid? EntryQIDOld = null;
            if (Data[3] != null && Data[3].Length != 0)
                EntryQIDOld = new Guid(Data[3]);

            System.Int32? DetailID = null;
            if (Data[4] != null && Data[4].Length != 0)
                DetailID = Convert.ToInt32(Data[4]);

            System.Int32? DetailIDOld = null;
            if (Data[5] != null && Data[5].Length != 0)
                DetailIDOld = Convert.ToInt32(Data[5]);

            System.Guid? YearQID = null;
            if (Data[6] != null && Data[6].Length != 0)
                YearQID = new Guid(Data[6]);

            System.Guid? PeriodQID = null;
            if (Data[7] != null && Data[7].Length != 0)
                PeriodQID = new Guid(Data[7]);

            System.Int32? Sort = null;
            if (Data[8] != null && Data[8].Length != 0)
                Sort = Convert.ToInt32(Data[8]);

            System.Guid? AccountantQID = null;
            if (Data[9] != null && Data[9].Length != 0)
                AccountantQID = new Guid(Data[9]);

            System.String Impact = null;
            if (Data[10] != null && Data[10].Length != 0)
                Impact = Data[10];

            System.Guid? AccountQID = null;
            if (Data[11] != null && Data[11].Length != 0)
                AccountQID = new Guid(Data[11]);

            System.Decimal? Value = null;
            if (Data[12] != null && Data[12].Length != 0)
                Value = Convert.ToDecimal(Data[12]);

            System.Decimal? LocalValue = null;
            if (Data[13] != null && Data[13].Length != 0)
                LocalValue = Convert.ToDecimal(Data[13]);

            System.Decimal? ImpactValue = null;
            if (Data[14] != null && Data[14].Length != 0)
                ImpactValue = Convert.ToDecimal(Data[14]);

            System.Decimal? ImpactLocalValue = null;
            if (Data[15] != null && Data[15].Length != 0)
                ImpactLocalValue = Convert.ToDecimal(Data[15]);

            System.Guid? CurrencyQID = null;
            if (Data[16] != null && Data[16].Length != 0)
                CurrencyQID = new Guid(Data[16]);

            System.Byte? Exchange = null;
            if (Data[17] != null && Data[17].Length != 0)
                Exchange = Convert.ToByte(Data[17]);

            System.Decimal? ExchangeValue = null;
            if (Data[18] != null && Data[18].Length != 0)
                ExchangeValue = Convert.ToDecimal(Data[18]);

            System.Guid? AnalyticalQID = null;
            if (Data[19] != null && Data[19].Length != 0)
                AnalyticalQID = new Guid(Data[19]);

            System.Guid? AUnitQID = null;
            if (Data[20] != null && Data[20].Length != 0)
                AUnitQID = new Guid(Data[20]);

            System.Guid? BankAccountQID = null;
            if (Data[30] != null && Data[30].Length != 0)
                BankAccountQID = new Guid(Data[30]);

            System.Decimal? Balance = null;
            if (Data[31] != null && Data[31].Length != 0)
                Balance = Convert.ToDecimal(Data[31]);

            System.String BalanceImpact = null;
            if (Data[32] != null && Data[32].Length != 0)
                BalanceImpact = Data[32];

            System.Decimal? LocalBalance = null;
            if (Data[33] != null && Data[33].Length != 0)
                LocalBalance = Convert.ToDecimal(Data[33]);

            System.String LocalBalanceImpact = null;
            if (Data[34] != null && Data[34].Length != 0)
                LocalBalanceImpact = Data[34];

            System.Decimal? ValuePCT = null;
            if (Data[35] != null && Data[35].Length != 0)
                ValuePCT = Convert.ToDecimal(Data[35]);

            System.DateTime? Date = null;
            if (Data[36] != null && Data[36].Length != 0)
                Date = Convert.ToDateTime(Data[36]);

            System.String Description = null;
            if (Data[37] != null && Data[37].Length != 0)
                Description = Data[37];

            System.String SystemDescription = null;
            if (Data[38] != null && Data[38].Length != 0)
                SystemDescription = Data[38];

            System.Int32? SourceDetailID = null;
            if (Data[39] != null && Data[39].Length != 0)
                SourceDetailID = Convert.ToInt32(Data[39]);


            System.Guid? iAccountQID = null;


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

            iCore.GLD.iGld_Entry_Details Entry_Details = new iCore.GLD.iGld_Entry_Details(Hallmark);

            System.String iModify = UserName;
            System.DateTime? iModifyTime = DateTime.Now;
            System.String iModifySystem = "DMS-iGld-Entry-Details";
            System.String iModifyDevice = HttpContext.Current.Request.ServerVariables["REMOTE_HOST"];

            try
            {
                Entry_Details.iGld_Entry_Details_Sp_Upd(
                    iSession,
             iLang,
             ref iProcess,
             ChartQID,
             ChartQIDOld,
             EntryQID,
             EntryQIDOld,
             DetailID,
             DetailIDOld,
             YearQID,
             PeriodQID,
             Sort,
             AccountantQID,
             Impact,
             AccountQID,
             Value,
             LocalValue,
             ImpactValue,
             ImpactLocalValue,
             CurrencyQID,
             Exchange,
             ExchangeValue,
             AnalyticalQID,
             AUnitQID,
             BankAccountQID,
             Balance,
             BalanceImpact,
             LocalBalance,
             LocalBalanceImpact,
             ValuePCT,
             Date,
             Description,
             SystemDescription,
             SourceDetailID,
             iAccountQID,
             iModify,
             iModifyTime,
             iModifySystem,
             iModifyDevice,
             iUser,
            ref iMessage,
            ref iMessageText); ;
                iMessageText = "Number of effected rows is " + Entry_Details.Rows.Count.ToString();
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }


            JavaScriptSerializer Js = new JavaScriptSerializer();
            List<Dictionary<string, string>> rows = new List<Dictionary<string, string>>();
            Dictionary<string, string> row;


            foreach (System.Data.DataRow dr in Entry_Details.Rows)
            {
                row = new Dictionary<string, string>();

                foreach (System.Data.DataColumn dc in Entry_Details.Columns)
                {
                    if (!Accept(dc.ColumnName))
                        continue;
                    object data = dr[dc.ColumnName];
                    string datastring = "";

                    if (dc.ColumnName.Contains("Value") || dc.ColumnName.Contains("Total"))
                    {
                        iCode.FormatDataType formatDataType = new iCode.FormatDataType(dc);
                        datastring = formatDataType.GetDecimalValue(data, 2);
                    }
                    else if (dc.ColumnName == "Date")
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



            result = "{\"iClass\":\"Success\", \"iMessage\":\"" + iMessageText + "\",\n";
            result += "\"iData\":";
            result += Js.Serialize(rows);
            result += "\n}";

            return result;
        }

        [WebMethod(EnableSession = true)]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string iGld_Entry_Details_Del(string[] Credential, string[] Data)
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

            System.Guid? ChartQID = null;
            if (Data[0].Length != 0)
                ChartQID = new Guid(Data[0]);

            System.Guid? EntryQID = null;
            if (Data[1].Length != 0)
                EntryQID = new Guid(Data[1]);

            System.Int32? DetailID = null;
            if (Data[2].Length != 0)
                DetailID = Convert.ToInt32(Data[2]);

            System.String iUser = null;
            System.Int32? iMessage = null;
            System.String iMessageText = null;

            System.Boolean? iDeleteRelatedData = null;
            if (Data[3].Length != 0)
                iDeleteRelatedData = Convert.ToBoolean(Data[3]);

            System.Int32? iReference = null;
            if (Data[4].Length != 0)
                iReference = Convert.ToInt32(Data[4]);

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

            iCore.GLD.iGld_Entry_Details Entry_Details = new iCore.GLD.iGld_Entry_Details(Hallmark);

            try
            {
                Entry_Details.iGld_Entry_Details_Sp_Del(
            iSession,
            iLang,
            ref iProcess,
            ChartQID,
            EntryQID,
            DetailID,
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


            foreach (System.Data.DataRow dr in Entry_Details.Rows)
            {
                row = new Dictionary<string, string>();

                foreach (System.Data.DataColumn dc in Entry_Details.Columns)
                {
                    if (!Accept(dc.ColumnName))
                        continue;
                    object data = dr[dc.ColumnName];
                    string datastring = "";

                    if (dc.ColumnName.Contains("Value") || dc.ColumnName.Contains("Total"))
                    {
                        iCode.FormatDataType formatDataType = new iCode.FormatDataType(dc);
                        datastring = formatDataType.GetDecimalValue(data, 2);
                    }
                    else if (dc.ColumnName == "Date")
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



            result = "{\"iClass\":\"Success\", \"iMessage\":\"" + iMessageText + "\",\n";
            result += "\"iData\":";
            result += Js.Serialize(rows);
            result += "\n}";

            return result;

        }

        [WebMethod(EnableSession = true)]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string iGld_Ledger_Entries_Sp_Qry(string[] Credential, string[] Data)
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

            System.Guid? ChartQID = null;
            if (Data[0].Length != 0)
                ChartQID = new Guid(Data[0]);


            System.Guid? AccountQID = null;
            if (Data[1].Length != 0)
                AccountQID = new Guid(Data[1]);

            System.Guid? CurrencyQID = null;
            if (Data[2].Length != 0)
                CurrencyQID = new Guid(Data[2]);

            System.Guid? AnalyticalQID = null;
            if (Data[3].Length != 0)
                AnalyticalQID = new Guid(Data[3]);

            System.Guid? AUnitQID = null;
            if (Data[4].Length != 0)
                AUnitQID = new Guid(Data[4]);


            System.Guid? BankAccountQID = null;
            if (Data[5].Length != 0)
                BankAccountQID = new Guid(Data[5]);

            System.DateTime? FromDate = null;
            if (Data[6].Length != 0)
                FromDate = Convert.ToDateTime(Data[6]);

            System.DateTime? ToDate = null;
            if (Data[7].Length != 0)
                ToDate = Convert.ToDateTime(Data[7]);

            //System.Boolean? Unconfirmed = null;
            //if (Data[8].Length != 0)
            //    Unconfirmed = Convert.ToBoolean(Data[8]);

            //System.Boolean? Unbalanced = null;
            //if (Data[9].Length != 0)
            //    Unbalanced = Convert.ToBoolean(Data[9]);

           

            System.Guid? iAccountQID = null;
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

            iCore.GLD.iGld_Entry_Details Entry_Details = new iCore.GLD.iGld_Entry_Details(Hallmark);
            System.Data.DataTable dataTable = new System.Data.DataTable();
            try
            {
                
                dataTable = Entry_Details.iGld_Ledger_Entries_Sp(
             ref iAffectedRowsNo,
             iSession,
             iLang,
             ref iProcess,
             ChartQID,
             AccountQID,
             CurrencyQID,
             AnalyticalQID,
             AUnitQID,
             BankAccountQID,
             FromDate,
             ToDate,
             false,
             false,
             iAccountQID,
             iUser,
             ref iMessage,
             ref iMessageText
             );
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


            foreach (System.Data.DataRow dr in dataTable.Rows)
            {
                row = new Dictionary<string, string>();
                byte Dec = 2;

                foreach (System.Data.DataColumn dc in dataTable.Columns)
                {
                    if (!Accept(dc.ColumnName))
                        continue;

                    object data = dr[dc.ColumnName];
                    string datastring = "";

                    if (dc.ColumnName == "BalanceImpact" || dc.ColumnName == "LocalBalanceImpact" || dc.ColumnName == "Impact")
                    {
                        datastring = data.ToString();
                    }
                    else if (
                        dc.ColumnName.Contains("Value") ||
                        dc.ColumnName == "Balance" ||
                        dc.ColumnName.Contains("ImpactValue") ||
                        dc.ColumnName.Contains("ImpactLocalValue") ||
                        dc.ColumnName.Contains("ExchangeValue") ||
                        dc.ColumnName.Contains("DebitValue") ||
                        dc.ColumnName.Contains("CreditValue") ||
                        dc.ColumnName.Contains("DebitBalance") ||
                        dc.ColumnName.Contains("CreditBalance") ||
                        dc.ColumnName == "LocalBalance")
                    {
                        iCode.FormatDataType formatDataType = new iCode.FormatDataType(dc);
                        datastring = formatDataType.GetDecimalValue(data, Dec);
                    }
                    else if (dc.ColumnName == "Date")
                    {
                        iCode.FormatDataType formatDataType = new iCode.FormatDataType(dc);
                        datastring = formatDataType.GetDateValue(data);
                    }
                    else
                        datastring = data.ToString();


                    row.Add(dc.ColumnName, datastring);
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
        public string iGld_Entry_Details_Pivot_Sp_Qry(string[] Credential, string[] Data)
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

            System.Guid? ChartQID = null;
            if (Data[0] != null && Data[0].Length != 0)
                ChartQID = new Guid(Data[0]);


            System.Guid? EntryQID = null;
            if (Data[1] != null && Data[1].Length != 0)
                EntryQID = new Guid(Data[1]);

            System.Int32? DetailID = null;
            if (Data[2] != null && Data[2].Length != 0)
                DetailID = Convert.ToInt32(Data[2]);

            System.Guid? YearQID = null;
            if (Data[3] != null && Data[3].Length != 0)
                YearQID = new Guid(Data[3]);

            System.Guid? PeriodQID = null;
            if (Data[4] != null && Data[4].Length != 0)
                PeriodQID = new Guid(Data[4]);

            System.Guid? CurrencyQID = null;
            if (Data[5] != null && Data[5].Length != 0)
                CurrencyQID = new Guid(Data[5]);

            System.Guid? AccountQID = null;
            if (Data[6] != null && Data[6].Length != 0)
                AccountQID = new Guid(Data[6]);

            System.Guid? AnalyticalQID = null;
            if (Data[7] != null && Data[7].Length != 0)
                AnalyticalQID = new Guid(Data[7]);

            System.Guid? AUnitQID = null;
            if (Data[8] != null && Data[8].Length != 0)
                AUnitQID = new Guid(Data[8]);

            System.Int32? SourceDetailID = null;
            if (Data[9] != null && Data[9].Length != 0)
                SourceDetailID = Convert.ToInt32(Data[9]);

            System.Guid? iAccountQID = null;
            System.String iUser = UserName;
            System.Int32? iMessage = null;
            System.String iMessageText = null;


            System.String Top = null;
            if (Data[10] != null && Data[10].Length != 0)
                Top = Data[10];

            System.String Where = null;
            if (Data[11] != null && Data[11].Length != 0)
                Where = Data[11];


            System.String Keyword = null;
            if (Data[12] != null && Data[12].Length != 0)
                Keyword = Data[12];


            System.String Order = null;
            if (Data[13] != null && Data[13].Length != 0)
                Order = Data[13];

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

            iCore.GLD.iGld_Entry_Details Entry_Details = new iCore.GLD.iGld_Entry_Details(Hallmark);

            try
            {
                Entry_Details.iGld_Entry_Details_Pivot_Sp_Qry(
             ref iAffectedRowsNo,
             iSession,
             iLang,
             ref iProcess,
             ChartQID,
             EntryQID,
             DetailID,
             YearQID,
             PeriodQID,
             AccountQID,
             CurrencyQID,
             AnalyticalQID,
             AUnitQID,
             SourceDetailID,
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
            Js.MaxJsonLength = Int32.MaxValue;
            List<Dictionary<string, string>> rows = new List<Dictionary<string, string>>();
            Dictionary<string, string> row;


            foreach (System.Data.DataRow dr in Entry_Details.Rows)
            {
                row = new Dictionary<string, string>();
                byte Dec = 2;

                foreach (System.Data.DataColumn dc in Entry_Details.Columns)
                {
                    if (!Accept(dc.ColumnName))
                        continue;

                    object data = dr[dc.ColumnName];
                    string datastring = "";

                    if (dc.ColumnName == "BalanceImpact" || dc.ColumnName == "LocalBalanceImpact" || dc.ColumnName == "Impact")
                    {
                        datastring = data.ToString();
                    }
                    else if (
                        dc.ColumnName.Contains("Value") ||
                        dc.ColumnName == "Balance" ||
                        dc.ColumnName.Contains("ImpactValue") ||
                        dc.ColumnName.Contains("ImpactLocalValue") ||
                        dc.ColumnName.Contains("ExchangeValue") ||
                        dc.ColumnName.Contains("DebitValue") ||
                        dc.ColumnName.Contains("CreditValue") ||
                        dc.ColumnName.Contains("DebitBalance") ||
                        dc.ColumnName.Contains("CreditBalance") ||
                        dc.ColumnName == "LocalBalance")
                    {
                        iCode.FormatDataType formatDataType = new iCode.FormatDataType(dc);
                        datastring = formatDataType.GetDecimalValue(data, Dec);
                    }
                    else if (dc.ColumnName == "DateTime")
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


            #region NoOfRecordGrid
            int NoOfRecord = Entry_Details.iGld_Entry_Details_Pivot_Fn_Count(ChartQID, null, null);
            int? NoOfRecordGrid = rows.Count();
            //NoOfRecordGrid = rows.Count();
            var iAccountName = iAcc["Name"];
            #endregion
            #region ResultNoOfRecord
            int? ResultNoOfRecord = 0;
            Entry_Details.iGld_Entry_Details_Pivot_Sp_Qry_Count(ref iAffectedRowsNo,
            iSession,
            iLang,
            ref iProcess,
             ChartQID,
             EntryQID,
             DetailID,
             YearQID,
             PeriodQID,
             AccountQID,
             CurrencyQID,
             AnalyticalQID,
             AUnitQID,
             SourceDetailID,
            iAccountQID,
            iUser,
            ref iMessage,
            ref iMessageText,
            Where,
            Keyword,
            ref ResultNoOfRecord);
            #endregion

            result = "{\"iClass\":\"Success\", \"iMessage\":\"" + iMessageText + "\"";
            result += ",\n\"NoOfRecord\":\"";
            result += NoOfRecord.ToString() + "\"";
            result += ",\n\"ResultNoOfRecord\":\"";
            result += ResultNoOfRecord.ToString() + "\"";
            result += ",\n\"NoOfRecordGrid\":\"";
            result += NoOfRecordGrid.ToString() + "\"";
            result += ",\n\"iAccountName\":\"";
            result += iAccountName.ToString() + "\"";
            result += ",\n\"iData\":";
            result += Js.Serialize(rows);
            result += "\n}";

            return result;



        }



        [WebMethod(EnableSession = true)]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string iExportExcel(string[] Credential, string[] Data)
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
            // System.Guid? iQID, System.Guid? PeriodQID, System.Guid? iAccountQID
            #region Paramater
            // Construct the folder path
            string folderPath = HttpContext.Current.Server.MapPath($"/iForms/Export");

            // Create the folder if it doesn't exist
            if (!System.IO.Directory.Exists(folderPath))
            {
                System.IO.Directory.CreateDirectory(folderPath);
            }

            System.String iEntry = HttpContext.Current.User.Identity.Name;

            System.DateTime? iEntryTime = DateTime.Now;
            System.String filePath = System.IO.Path.Combine(folderPath, $"{iEntryTime:yyyy-MM-dd-hh-mm-ss}" + " - " + $"{iEntry:D3}" + " - " + "Entry_DetailsExcel.xlsx");


            //System.Guid? iAccountQID = null;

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

            iCore.GLD.iGld_Entry_Details Entry_Details = new iCore.GLD.iGld_Entry_Details(Hallmark);


            try
            {
                #region GetLastYear
                Entry_Details.ExportToExcel(
                    filePath
                                );
                #endregion
                //iMessageText = "Number of effected rows is " + dataTable.Rows.Count.ToString();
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





            result += Js.Serialize(rows);
            return result;
        }



        [WebMethod(EnableSession = true)]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string iGld_Ledger_Entries_Sp_Closed_Qry(string[] Credential, string[] Data)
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

            System.Guid? ChartQID = null;
            if (Data[0].Length != 0)
                ChartQID = new Guid(Data[0]);


            System.Guid? AccountQID = null;
            if (Data[1].Length != 0)
                AccountQID = new Guid(Data[1]);

            System.Guid? CurrencyQID = null;
            if (Data[2].Length != 0)
                CurrencyQID = new Guid(Data[2]);

            System.Guid? AnalyticalQID = null;
            if (Data[3].Length != 0)
                AnalyticalQID = new Guid(Data[3]);

            System.Guid? AUnitQID = null;
            if (Data[4].Length != 0)
                AUnitQID = new Guid(Data[4]);


            System.Guid? BankAccountQID = null;
            if (Data[5].Length != 0)
                BankAccountQID = new Guid(Data[5]);

            System.DateTime? FromDate = null;
            if (Data[6].Length != 0)
                FromDate = Convert.ToDateTime(Data[6]);

            System.DateTime? ToDate = null;
            if (Data[7].Length != 0)
                ToDate = Convert.ToDateTime(Data[7]);

            //System.Boolean? Unconfirmed = null;
            //if (Data[8].Length != 0)
            //    Unconfirmed = Convert.ToBoolean(Data[8]);

            //System.Boolean? Unbalanced = null;
            //if (Data[9].Length != 0)
            //    Unbalanced = Convert.ToBoolean(Data[9]);



            System.Guid? iAccountQID = null;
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

            iCore.GLD.iGld_Entry_Details Entry_Details = new iCore.GLD.iGld_Entry_Details(Hallmark);
            System.Data.DataTable dataTable = new System.Data.DataTable();
            try
            {

                dataTable = Entry_Details.iGld_Ledger_Entries_Sp_CLOSED(
             ref iAffectedRowsNo,
             iSession,
             iLang,
             ref iProcess,
             ChartQID,
             AccountQID,
             CurrencyQID,
             AnalyticalQID,
             AUnitQID,
             BankAccountQID,
             FromDate,
             ToDate,
             false,
             false,
             iAccountQID,
             iUser,
             ref iMessage,
             ref iMessageText
             );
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


            foreach (System.Data.DataRow dr in dataTable.Rows)
            {
                row = new Dictionary<string, string>();
                byte Dec = 2;

                foreach (System.Data.DataColumn dc in dataTable.Columns)
                {
                    if (!Accept(dc.ColumnName))
                        continue;

                    object data = dr[dc.ColumnName];
                    string datastring = "";

                    if (dc.ColumnName == "BalanceImpact" || dc.ColumnName == "LocalBalanceImpact" || dc.ColumnName == "Impact")
                    {
                        datastring = data.ToString();
                    }
                    else if (
                        dc.ColumnName.Contains("Value") ||
                        dc.ColumnName == "Balance" ||
                        dc.ColumnName.Contains("ImpactValue") ||
                        dc.ColumnName.Contains("ImpactLocalValue") ||
                        dc.ColumnName.Contains("ExchangeValue") ||
                        dc.ColumnName.Contains("DebitValue") ||
                        dc.ColumnName.Contains("CreditValue") ||
                        dc.ColumnName.Contains("DebitBalance") ||
                        dc.ColumnName.Contains("CreditBalance") ||
                        dc.ColumnName == "LocalBalance")
                    {
                        iCode.FormatDataType formatDataType = new iCode.FormatDataType(dc);
                        datastring = formatDataType.GetDecimalValue(data, Dec);
                    }
                    else if (dc.ColumnName == "Date")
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

            result = "{\"iClass\":\"Success\", \"iMessage\":\"" + iMessageText + "\",\n";
            result += "\"iData\":";
            result += Js.Serialize(rows);
            result += "\n}";

            return result;
        }

        string Get_iGld_Entry_Details_Qry(System.Guid? ChartQID, System.Guid? EntryQID, System.Int32? DetailID)
        {
            string result = "";

            languages.ReadCookies(out this.LanguageCode, out this.LanguageDirection);


            #region Paramater
            System.Int32 iAffectedRowsNo = 0;
            System.Guid? iSession = null;
            System.String iLang = this.LanguageCode;
            System.Int32? iProcess = null;
            //System.Guid? ChartQID = null;
            //System.Guid? EntryQID = null;
            //System.Int32? DetailID = null;
            System.Guid? YearQID = null;
            System.Guid? PeriodQID = null;
            System.Guid? AccountQID = null;
            System.Guid? CurrencyQID = null;
            System.Guid? AnalyticalQID = null;
            System.Guid? AUnitQID = null;
            System.Int32? SourceDetailID = null;
            System.Guid? iAccountQID = null;
            System.String iUser = HttpContext.Current.User.Identity.Name;
            System.Int32? iMessage = null;
            System.String iMessageText = null;
            System.String Top = null;
            System.String Where = null;
            System.String Keyword = null;
            System.String Order = null;
            System.Data.DataRow iAcc;
            iAcc = (System.Data.DataRow)HttpContext.Current.Session["iAcc"];
            iAccountQID = (Guid)iAcc["iQID"];
            #endregion

            iCore.GLD.iGld_Entry_Details Entry_Details = new iCore.GLD.iGld_Entry_Details(Hallmark);

            Entry_Details.iGld_Entry_Details_Sp_Qry(

             ref iAffectedRowsNo,
             iSession,
             iLang,
             ref iProcess,
             ChartQID,
             EntryQID,
             DetailID,
             YearQID,
             PeriodQID,
             AccountQID,
             CurrencyQID,
             AnalyticalQID,
             AUnitQID,
             SourceDetailID,
             iAccountQID,
             iUser,
             ref iMessage,
             ref iMessageText,
             Top,
             Where,
             Keyword,
             Order);


            JavaScriptSerializer Js = new JavaScriptSerializer();
            Js.MaxJsonLength = Int32.MaxValue;
            List<Dictionary<string, string>> rows = new List<Dictionary<string, string>>();
            Dictionary<string, string> row;


            foreach (System.Data.DataRow dr in Entry_Details.Rows)
            {
                row = new Dictionary<string, string>();
                byte Dec = 2;

                foreach (System.Data.DataColumn dc in Entry_Details.Columns)
                {
                    if (!Accept(dc.ColumnName))
                        continue;

                    object data = dr[dc.ColumnName];
                    string datastring = "";

                    if (dc.ColumnName == "BalanceImpact" || dc.ColumnName == "LocalBalanceImpact" || dc.ColumnName == "Impact")
                    {
                        datastring = data.ToString();
                    }
                    else if (
                        dc.ColumnName.Contains("Value") ||
                        dc.ColumnName == "Balance" ||
                        dc.ColumnName.Contains("ImpactValue") ||
                        dc.ColumnName.Contains("ImpactLocalValue") ||
                        dc.ColumnName.Contains("ExchangeValue") ||
                        dc.ColumnName.Contains("DebitValue") ||
                        dc.ColumnName.Contains("CreditValue") ||
                        dc.ColumnName.Contains("DebitBalance") ||
                        dc.ColumnName.Contains("CreditBalance") ||
                        dc.ColumnName == "LocalBalance")
                    {
                        iCode.FormatDataType formatDataType = new iCode.FormatDataType(dc);
                        datastring = formatDataType.GetDecimalValue(data, Dec);
                    }
                    else if (dc.ColumnName == "DateTime")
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
            result += Js.Serialize(rows);
            return result;
        }
    }
}
