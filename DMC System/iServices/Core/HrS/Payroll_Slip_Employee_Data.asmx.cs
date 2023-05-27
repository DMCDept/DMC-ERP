using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.Security;
using System.Web.Script.Services;
using System.Web.Services;
using System.ServiceModel.Web;
using System.Web.Script.Serialization;

namespace DMC_System.iServices.Core.HrS
{
    /// <summary>
    /// Summary description for Payroll_Slip_Employee_Data
    /// </summary>
    [WebService(Namespace = "http://tempuri.org/")]
    [WebServiceBinding(ConformsTo = WsiProfiles.BasicProfile1_1)]
    [System.ComponentModel.ToolboxItem(false)]
    // To allow this Web Service to be called from script, using ASP.NET AJAX, uncomment the following line. 
    [System.Web.Script.Services.ScriptService]
    public class Payroll_Slip_Employee_Data : System.Web.Services.WebService
    {
        string LanguageCode = "en-us";
        string LanguageDirection = "ltr";
        string Hallmark = DMC_System.Properties.Settings.Default.Hallmark;
        iCore.Settings.Languages languages;

        public Payroll_Slip_Employee_Data()
        {
            languages = new iCore.Settings.Languages(Hallmark);
        }

        [WebMethod(EnableSession = true)]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string iHrS_Payroll_Slip_Employee_Data_Sp_Qry(string[] Credential, string[] Data)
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

            System.Guid? YearQID = null;
            if (Data[0] != null && Data[0].Length != 0)
                YearQID = new Guid(Data[0]);

            System.Guid? PeriodQID = null;
            if (Data[1] != null && Data[1].Length != 0)
                PeriodQID = new Guid(Data[1]);

            System.Int32? SlipSID = null;
            if (Data[2] != null && Data[2].Length != 0)
                SlipSID = Convert.ToInt32(Data[2]);

            System.Guid? EmployeeQID = null;
            if (Data[3] != null && Data[3].Length != 0)
                EmployeeQID = new Guid(Data[3]);

            System.Int32? SID = null;
            if (Data[4] != null && Data[4].Length != 0)
                SID = Convert.ToInt32(Data[4]);

            System.Guid? iAccountQID = null;
            System.String iUser = UserName;
            System.Int32? iMessage = null;
            System.String iMessageText = null;

            System.String Top = null;
            if (Data[5] != null && Data[5].Length != 0)
                Top = Data[5];

            System.String Where = null;
            if (Data[6] != null && Data[6].Length != 0)
                Where = Data[6];


            System.String Keyword = null;
            if (Data[7] != null && Data[7].Length != 0)
                Keyword = Data[7];


            System.String Order = null;
            if (Data[8] != null && Data[8].Length != 0)
                Order = Data[8];
          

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

            iCore.HrS.iHrS_Payroll_Slip_Employee_Data payroll_Slip_Employee_Data = new iCore.HrS.iHrS_Payroll_Slip_Employee_Data(Hallmark);

            #region payroll_Slip_Employee_Data
            try
            {
                #region iHrS_Payroll_Slip_Employee_Data_Sp_Qry  
                payroll_Slip_Employee_Data.iHrS_Payroll_Slip_Employee_Data_Sp_DT_Qry(
             ref iAffectedRowsNo,
             iSession,
             iLang,
             ref iProcess,
             YearQID,
             PeriodQID,
             SlipSID,
             EmployeeQID,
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

            List<Dictionary<string, string>> rows = new List<Dictionary<string, string>>();
            Dictionary<string, string> row;


            foreach (System.Data.DataRow dr in payroll_Slip_Employee_Data.Rows)
            {
                row = new Dictionary<string, string>();
                byte Dec = 0;

                foreach (System.Data.DataColumn dc in payroll_Slip_Employee_Data.Columns)
                {
                    if (!Accept(dc.ColumnName))
                        continue;

                    object data = dr[dc.ColumnName];
                    string datastring = "";
                    if (dc.ColumnName == "Decimal" ||
                        dc.ColumnName == "GrossValue" || dc.ColumnName == "LocalGrossValue" ||
                        dc.ColumnName == "Earning" || dc.ColumnName == "LocalEarning" ||
                        dc.ColumnName == "Deduction" || dc.ColumnName == "LocalDeduction" ||
                        dc.ColumnName == "Positive" || dc.ColumnName == "LocalPositive" ||
                        dc.ColumnName == "Negative" || dc.ColumnName == "LocalNegative" ||
                        dc.ColumnName == "NetValue" || dc.ColumnName == "LocalNetValue" ||
                        dc.ColumnName == "Paid" || dc.ColumnName == "LocalPaid")
                        Dec = System.Convert.ToByte(data);

                    if (dc.ColumnName == "DateTime")
                    {
                        datastring = System.Convert.ToDateTime(data).ToString("yyyy-MM-dd HH:mm:ss");
                    }
                    else if (dc.ColumnName == "Date")
                    {
                        datastring = System.Convert.ToDateTime(data).ToString("yyyy-MM-dd");
                    }
                    else if (dc.ColumnName == "Decimal" ||
                        dc.ColumnName == "GrossValue" || dc.ColumnName == "LocalGrossValue" ||
                        dc.ColumnName == "Earning" || dc.ColumnName == "LocalEarning" ||
                        dc.ColumnName == "Deduction" || dc.ColumnName == "LocalDeduction" ||
                        dc.ColumnName == "Positive" || dc.ColumnName == "LocalPositive" ||
                        dc.ColumnName == "Negative" || dc.ColumnName == "LocalNegative" ||
                        dc.ColumnName == "NetValue" || dc.ColumnName == "LocalNetValue" ||
                        dc.ColumnName == "Paid" || dc.ColumnName == "LocalPaid")
                    {
                        iCode.FormatDataType formatDataType = new iCode.FormatDataType(dc);
                        datastring = formatDataType.GetDecimalValue(data, Dec);
                    }
                    else
                        datastring = data.ToString();


                    row.Add(dc.ColumnName, datastring);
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

        bool Accept(string name)
        {
            bool result = false;
            switch (name)
            {
                case "YearQID": result = true; break;
                case "PeriodQID": result = true; break;
                case "SlipSID": result = true; break;
                case "EmployeeQID": result = true; break;
                case "SID": result = true; break;
                case "DateTime": result = true; break;
                case "ElementQID": result = true; break;
                case "ElementQID_Name": result = true; break;
                case "Impact": result = true; break;
                case "CurrencyQID": result = true; break;
                case "Exchange": result = true; break;
                case "ExchangeValue": result = true; break;
                case "Value": result = true; break;
                case "LocalValue": result = true; break;
                case "Notes": result = true; break;
                case "Origin": result = true; break;
                case "iAccountQID": result = true; break;

                default: result = false; break;
            }
            return result;
        }
    }
}
