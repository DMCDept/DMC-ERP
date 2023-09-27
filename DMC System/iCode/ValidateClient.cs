using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using iCore.Encryption.String;


namespace DMC_System.iCode
{
    public class ValidateClient
    {
        string hallmark;
        public string ClientHallmark;

        string machineName;
        public string ClientMachineName;

        public string userName = "anonymouse";
        public ValidateClient()
        {
            hallmark = DMC_System.Properties.Settings.Default.Hallmark;
        }


        public ValidateClient(string Hallmark)
        {
            hallmark = DMC_System.Properties.Settings.Default.Hallmark;
            ClientHallmark = Hallmark;
        }


        public ValidateClient(string Hallmark, string MachineName, string UserName)
        {
            hallmark = DMC_System.Properties.Settings.Default.Hallmark;
            ClientHallmark = Hallmark;

            machineName = HttpContext.Current.Server.MachineName;
            ClientMachineName = MachineName;

            userName = UserName;
        }

        public bool IsValidated()
        {
            bool vaild = false;

            Low low = new Low();
            ClientHallmark = low.Decrypt(ClientHallmark, hallmark);
            vaild = ClientHallmark == hallmark;
            return vaild;
        }


        public bool IsMachineValidated()
        {
            bool vaild = false;

            Low low = new Low();
            ClientMachineName = low.Decrypt(ClientMachineName, hallmark);
            vaild = ClientMachineName == machineName;
            return vaild;
        }


        public bool IsUserValidated()
        {
            bool vaild = false;

            Low low = new Low();
            userName = low.Decrypt(userName, hallmark);
            vaild = userName == HttpContext.Current.User.Identity.Name;
            return vaild;
        }
    }
}