using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.Security;
using System.Web.Script.Services;
using System.Web.Services;
using System.ServiceModel.Web;
using System.Web.Script.Serialization;
using System.Security.Cryptography;

namespace DMC_System.iServices.Core.Gld
{
    /// <summary>
    /// Summary description for Entry_Record_Details
    /// </summary>
    [WebService(Namespace = "http://tempuri.org/")]
    [WebServiceBinding(ConformsTo = WsiProfiles.BasicProfile1_1)]
    [System.ComponentModel.ToolboxItem(false)]
    // To allow this Web Service to be called from script, using ASP.NET AJAX, uncomment the following line. 
    [System.Web.Script.Services.ScriptService]
    public class Entry_Record_Details : System.Web.Services.WebService
    {

        string LanguageCode = "en-us";
        string LanguageDirection = "ltr";
        string Hallmark = DMC_System.Properties.Settings.Default.Hallmark;
        iCore.Settings.Languages languages;

        public Entry_Record_Details()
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
            System.Guid? RecordQID = null;
            if (Data[0].Length != 0)
                RecordQID = new Guid(Data[0]);

              System.Int32? SID = null;
            if (Data[1].Length != 0)
                SID = Convert.ToInt32(Data[1]);

              System.Guid? ChartQID = null;
            if (Data[2].Length != 0)
                ChartQID = new Guid(Data[2]);

            System.Guid? YearQID = null;
            if (Data[3].Length != 0)
                YearQID = new Guid(Data[3]);

            System.Guid? PeriodQID = null;
            if (Data[4].Length != 0)
                PeriodQID = new Guid(Data[4]);

            System.Guid? AccountQID = null;
            if (Data[5].Length != 0)
                AccountQID = new Guid(Data[5]);

            System.Guid? CurrencyQID = null;
            if (Data[6].Length != 0)
                CurrencyQID = new Guid(Data[6]);

            System.Guid? AnalyticalQID = null;
            if (Data[7].Length != 0)
                AnalyticalQID = new Guid(Data[7]);

            System.Guid? AUnitQID = null;
            if (Data[8].Length != 0)
                AUnitQID = new Guid(Data[8]);

            System.Guid? BankAccountQID = null;
            if (Data[9].Length != 0)
                BankAccountQID = new Guid(Data[9]);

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
            }
            iAccountQID = (Guid)iAcc["iQID"];
            #endregion

            iCore.Gld.iGld_Entry_Record_Details Entry_Record_Details = new iCore.Gld.iGld_Entry_Record_Details(Hallmark);

            string iMessageText = "";
            System.Data.DataTable dataTable = null;

            try
            {
                dataTable = Entry_Record_Details.GetOrigin(
                    RecordQID,
                    SID,
                   ChartQID,
                   YearQID,
                   PeriodQID,
                   AccountQID,
                   CurrencyQID,
                   AnalyticalQID,
                   AUnitQID,
                   BankAccountQID,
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
            System.Guid? RecordQID = null;
            if (Data[0].Length != 0)
                RecordQID = new Guid(Data[0]);

            System.Int32? SID = null;
            if (Data[1].Length != 0)
                SID = Convert.ToInt32(Data[1]);

            System.Guid? ChartQID = null;
            if (Data[2].Length != 0)
                ChartQID = new Guid(Data[2]);

            System.Guid? YearQID = null;
            if (Data[3].Length != 0)
                YearQID = new Guid(Data[3]);

            System.Guid? PeriodQID = null;
            if (Data[4].Length != 0)
                PeriodQID = new Guid(Data[4]);

            System.Guid? AccountQID = null;
            if (Data[5].Length != 0)
                AccountQID = new Guid(Data[5]);

            System.Guid? CurrencyQID = null;
            if (Data[6].Length != 0)
                CurrencyQID = new Guid(Data[6]);

            System.Guid? AnalyticalQID = null;
            if (Data[7].Length != 0)
                AnalyticalQID = new Guid(Data[7]);

            System.Guid? AUnitQID = null;
            if (Data[8].Length != 0)
                AUnitQID = new Guid(Data[8]);

            System.Guid? BankAccountQID = null;
            if (Data[9].Length != 0)
                BankAccountQID = new Guid(Data[9]);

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
            }
            iAccountQID = (Guid)iAcc["iQID"];
            #endregion

            iCore.Gld.iGld_Entry_Record_Details Entry_Record_Details = new iCore.Gld.iGld_Entry_Record_Details(Hallmark);

            string iMessageText = "";
            //System.Data.DataTable dataTable = null;

            try
            {
                Entry_Record_Details.GetView(
                    RecordQID,
                    SID,
                   ChartQID,
                   YearQID,
                   PeriodQID,
                   AccountQID,
                   CurrencyQID,
                   AnalyticalQID,
                   AUnitQID,
                   BankAccountQID,
                   iAccountQID);
                iMessageText = "Number of effected rows is " + Entry_Record_Details.Rows.Count.ToString();
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }


            JavaScriptSerializer Js = new JavaScriptSerializer();
            List<Dictionary<string, string>> rows = new List<Dictionary<string, string>>();
            Dictionary<string, string> row;


            foreach (System.Data.DataRow dr in Entry_Record_Details.Rows)
            {
                row = new Dictionary<string, string>();

                foreach (System.Data.DataColumn dc in Entry_Record_Details.Columns)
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
        public string iGld_Entry_Record_Details_Qry(string[] Credential, string[] Data)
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

            System.Guid? RecordQID = null;
            if (Data[0].Length != 0)
                RecordQID = new Guid(Data[0]);

            System.Int32? SID = null;
            if (Data[1].Length != 0)
                SID = Convert.ToInt32(Data[1]);

            System.Guid? ChartQID = null;
            if (Data[2].Length != 0)
                ChartQID = new Guid(Data[2]);

            System.Guid? YearQID = null;
            if (Data[3].Length != 0)
                YearQID = new Guid(Data[3]);

            System.Guid? PeriodQID = null;
            if (Data[4].Length != 0)
                PeriodQID = new Guid(Data[4]);

            System.Guid? AccountQID = null;
            if (Data[5].Length != 0)
                AccountQID = new Guid(Data[5]);

            System.Guid? CurrencyQID = null;
            if (Data[6].Length != 0)
                CurrencyQID = new Guid(Data[6]);

            System.Guid? AnalyticalQID = null;
            if (Data[7].Length != 0)
                AnalyticalQID = new Guid(Data[7]);

            System.Guid? AUnitQID = null;
            if (Data[8].Length != 0)
                AUnitQID = new Guid(Data[8]);

            System.Guid? BankAccountQID = null;
            if (Data[9].Length != 0)
                BankAccountQID = new Guid(Data[9]);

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

            iCore.Gld.iGld_Entry_Record_Details Entry_Record_Details = new iCore.Gld.iGld_Entry_Record_Details(Hallmark);

            try
            {
                Entry_Record_Details.iGld_Entry_Record_Details_Sp_Qry(
             ref iAffectedRowsNo,
             iSession,
             iLang,
             ref iProcess,
            RecordQID,
            SID,
            ChartQID,
            YearQID,
            PeriodQID,
            AccountQID,
            CurrencyQID,
            AnalyticalQID,
            AUnitQID,
            BankAccountQID,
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


            foreach (System.Data.DataRow dr in Entry_Record_Details.Rows)
            {
                row = new Dictionary<string, string>();
                byte Dec = 2;

                foreach (System.Data.DataColumn dc in Entry_Record_Details.Columns)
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
        public string iGld_Entry_Record_Details_Qry_Count(string[] Credential, string[] Data)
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

            System.Guid? RecordQID = null;
            if (Data[0].Length != 0)
                RecordQID = new Guid(Data[0]);

            System.Int32? SID = null;
            if (Data[1].Length != 0)
                SID = Convert.ToInt32(Data[1]);

            System.Guid? ChartQID = null;
            if (Data[2].Length != 0)
                ChartQID = new Guid(Data[2]);

            System.Guid? YearQID = null;
            if (Data[3].Length != 0)
                YearQID = new Guid(Data[3]);

            System.Guid? PeriodQID = null;
            if (Data[4].Length != 0)
                PeriodQID = new Guid(Data[4]);

            System.Guid? AccountQID = null;
            if (Data[5].Length != 0)
                AccountQID = new Guid(Data[5]);

            System.Guid? CurrencyQID = null;
            if (Data[6].Length != 0)
                CurrencyQID = new Guid(Data[6]);

            System.Guid? AnalyticalQID = null;
            if (Data[7].Length != 0)
                AnalyticalQID = new Guid(Data[7]);

            System.Guid? AUnitQID = null;
            if (Data[8].Length != 0)
                AUnitQID = new Guid(Data[8]);

            System.Guid? BankAccountQID = null;
            if (Data[9].Length != 0)
                BankAccountQID = new Guid(Data[9]);

            System.Guid? iAccountQID = null;
            System.String iUser = UserName;
            System.Int32? iMessage = null;
            System.String iMessageText = null;

            System.String Where = null;
            if (Data[10].Length != 0)
                Where = Data[10];

            System.String Keyword = null;
            if (Data[11].Length != 0)
                Keyword = Data[11];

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

            iCore.Gld.iGld_Entry_Record_Details Entry_Record_Details = new iCore.Gld.iGld_Entry_Record_Details(Hallmark);

            try
            {
                Entry_Record_Details.iGld_Entry_Record_Details_Sp_Qry_Count(
             ref iAffectedRowsNo,
             iSession,
             iLang,
             ref iProcess,
            RecordQID,
            SID,
            ChartQID,
            YearQID,
            PeriodQID,
            AccountQID,
            CurrencyQID,
            AnalyticalQID,
            AUnitQID,
            BankAccountQID,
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

        bool Accept(string name)
        {
            bool result = false;
            switch (name)
            {
                case "RecordQID": result = true; break;
                case "SID": result = true; break;
                case "ChartQID": result = true; break;
                case "EntryQID": result = true; break;
                case "DetailID": result = true; break;
                case "YearQID": result = true; break;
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
                case "iAccountQID": result = true; break;
                case "iEntry": result = true; break;
                case "iEntryTime": result = true; break;
                case "iEntrySystem": result = true; break;
                case "iEntryDevice": result = true; break;
                case "iModify": result = true; break;
                case "iModifyTime": result = true; break;
                case "iModifySystem": result = true; break;
                case "iModifyDevice": result = true; break;
                case "iLangImpact": result = true; break;
                case "iLangBalanceImpact": result = true; break;
                case "iLangLocalBalanceImpact": result = true; break;
                case "iLangDescription": result = true; break;
                case "iLangSystemDescription": result = true; break;
                case "AUnitQID_Name": result = true; break;
                case "iLangAUnitQID_Name": result = true; break;
                case "AccountQID_Name": result = true; break;
                case "iLangAccountQID_Name": result = true; break;
                case "iAccountQID_Name": result = true; break;
                case "iLangiAccountQID_Name": result = true; break;
                case "AnalyticalQID_Name": result = true; break;
                case "iLangAnalyticalQID_Name": result = true; break;
                case "BankAccountQID_Description": result = true; break;
                case "iLangBankAccountQID_Description": result = true; break;
                case "ChartQID_Name": result = true; break;
                case "iLangChartQID_Name": result = true; break;
                case "CurrencyQID_Name": result = true; break;
                case "iLangCurrencyQID_Name": result = true; break;
                case "PeriodQID_Name": result = true; break;
                case "iLangPeriodQID_Name": result = true; break;
                case "YearQID_Name": result = true; break;
                case "iLangYearQID_Name": result = true; break;
                case "RecordQID_Description": result = true; break;
                case "iLangRecordQID_Description": result = true; break;
                default: result = false; break;

            }
            return result;
        }
    }
}
